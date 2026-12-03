import json
import unittest
from unittest.mock import Mock, patch
from fastapi import HTTPException
from services import PatriotAIService
from patriot_ai import PatriotAIClient


class PatriotAITests(unittest.TestCase):
    def setUp(self):
        self.profiles = Mock()
        self.profiles.get.return_value = {"fullName": "Alex Morgan", "major": "Computer Science", "skills": ["Python"]}
        self.opportunities = Mock()
        self.opportunities.list_all.return_value = [{"id": "ai-intern", "title": "AI Internship", "major": "Computer Science", "skills": ["Python", "PyTorch"]}]
        self.ai = Mock()
        self.ai.ask.return_value = "Practice PyTorch before applying."
        self.service = PatriotAIService(self.profiles, self.opportunities, self.ai)

    def test_supported_questions(self):
        for question in ("fit", "skills", "prepare"):
            with self.subTest(question=question):
                result = self.service.ask("demo", "ai-intern", question)
                self.assertEqual(result["answer"], self.ai.ask.return_value)
                context, text = self.ai.ask.call_args.args
                self.assertEqual(context["student"]["skills"], ["Python"])
                self.assertNotIn("fullName", context["student"])
                self.assertIn("PyTorch", context["opportunity"]["skills"])
                self.assertEqual(text, result["question"])

    def test_invalid_question(self):
        with self.assertRaises(HTTPException) as error:
            self.service.ask("demo", "ai-intern", "other")
        self.assertEqual(error.exception.status_code, 400)
        self.ai.ask.assert_not_called()

    def test_missing_opportunity(self):
        with self.assertRaises(HTTPException) as error:
            self.service.ask("demo", "missing", "fit")
        self.assertEqual(error.exception.status_code, 404)
        self.ai.ask.assert_not_called()

    def test_missing_profile(self):
        self.profiles.get.return_value = None
        with self.assertRaises(HTTPException) as error:
            self.service.ask("demo", "ai-intern", "fit")
        self.assertEqual(error.exception.status_code, 404)
        self.ai.ask.assert_not_called()

    @patch("patriot_ai.urlopen")
    @patch.dict("os.environ", {"PATRIOT_AI_URL": "https://example.com", "PATRIOT_AI_KEY": "test-key", "PATRIOT_AI_MODEL": "gpt-4o", "PATRIOT_AI_VERSION": "2024-10-21", "PATRIOT_AI_CHAT_URL": ""})
    def test_api_request(self, urlopen):
        response = urlopen.return_value.__enter__.return_value
        response.read.return_value = json.dumps({"choices": [{"message": {"content": "Example answer"}}]}).encode()
        self.assertEqual(PatriotAIClient().ask({}, "Test question"), "Example answer")
        request = urlopen.call_args.args[0]
        self.assertEqual(request.full_url, "https://example.com/openai/deployments/gpt-4o/chat/completions?api-version=2024-10-21")
        self.assertEqual(request.get_header("Api-key"), "test-key")
        self.assertEqual(json.loads(request.data)["model"], "gpt-4o")
