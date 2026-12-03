# MasonCompass

**A Personalized Student Resource and Opportunity Discovery Platform for George Mason University**

**CS 321 – Software Engineering | Fall 2026**

## Project Overview

MasonCompass is a web application designed to help George Mason University students discover and organize internships, research opportunities, and scholarships in one centralized platform.

Our team developed a working prototype that allows students to manage their profiles, receive personalized recommendations, search for opportunities, view opportunity details, and save opportunities for later.

The current application uses a demonstration student and sample opportunity listings.

## Implemented Features

### 1. Student Profile
Students can view, edit, and save information such as their major, skills, interests, and career goals. Profile changes are saved in the database.

### 2. Personalized Recommendations
The system recommends opportunities based on information stored in the student's profile. The backend uses rule-based matching to rank opportunities by relevance.

### 3. Opportunity Search and Filtering
Students can browse opportunities and filter results by keyword, category, major, and location.

### 4. Opportunity Details
Students can open an opportunity to view its description, requirements, organization, location, and other available details.

### 5. Saved Opportunities
Students can bookmark opportunities, access their saved list, and remove bookmarks. Saved opportunities remain stored after refreshing the page.

## System Architecture

MasonCompass follows a layered software architecture that separates the user interface, business logic, and database operations.

| Layer | Technology |
|---|---|
| Frontend | React, JavaScript, Vite |
| Backend | Python, FastAPI |
| Database | SQLite, SQLAlchemy |
| Business Logic | Python services |
| Version Control | Git and GitHub |
| Project Management | GitHub Issues and GitHub Projects |

The current MVP uses SQLite as its default local database. PostgreSQL is supported through optional configuration but was not part of the verified local testing.

## Development and Testing

Our team integrated the five main components into one application.

During Deliverable 4, the following tests and checks were completed:

- 25 backend unit tests passed.
- The frontend production build passed.
- Student Profile changes were saved and retrieved successfully.
- Recommendations responded to saved profile information.
- Opportunity Search and Filtering returned matching results.
- Opportunity Details retrieved information through the backend.
- Saved Opportunities supported bookmarking, retrieving, and removing saved items.

These results describe the Deliverable 4 testing. The final implementation should be tested again before the Deliverable 5 presentation.

## How to Run MasonCompass

Detailed installation, setup, testing, and API instructions are available in the [Backend README](backend/README.md).

The backend runs locally using FastAPI, while the React frontend runs through Vite.

## Design Documentation

Each team member developed four diagrams documenting their assigned implementation.

- [Student Profile — Ridha Mahmood](docs/Ridha-StudentProfile-Diagrams.md)
- [Personalized Recommendations — Sanaa Karkera](docs/Sanaa-PersonalizedRecommendations-Diagrams.md)
- [Search and Filtering — Sadia Mou](docs/Sadia-SearchFilter-Diagrams.md)
- [Opportunity Details — Trey Irizarry](docs/Trey-InternshipDiscovery-Diagrams.md)
- [Saved Opportunities — Taj Dhaliwal](docs/Taj-SavedOpportunities-Diagrams.md)

## GitHub Project Management

The team used GitHub for version control, documentation, issue tracking, and coordination.

[View MasonCompass Scrum Development Project](https://github.com/users/rmah6390/projects/4/views/4)

## Development Team

| Team Member | Main Implementation Contributions |
|---|---|
| Ridha Mahmood | Student Profile, backend and database integration, frontend integration, testing |
| Sanaa Karkera | Personalized Recommendations, backend and database collaboration, project coordination |
| Sadia Rahman Mou | Opportunity Search and Filtering |
| Taj Dhaliwal | Saved Opportunities |
| Trey Irizarry | Opportunity Details |

All five members contributed design diagrams and documentation for their assigned work.

## Project Status

**Current Stage:** Integrated MVP completed for Deliverable 4. Endgame Sprint documentation and final presentation preparation for Deliverable 5.

The five main application features were successfully integrated and tested during Deliverable 4.

## Future Improvements

Potential future improvements include:

- Real GMU student authentication.
- Integration with live internship, scholarship, and research listings.
- More consistent layouts across the website.
- Clearer explanations of recommendation rankings.
- Expanded testing and error handling.
- Contextual AI assistance, subject to implementation and testing.

## Academic Information

**Course:** CS 321 – Software Engineering  
**Institution:** George Mason University  
**Semester:** Fall 2026

---

*MasonCompass – Helping GMU students discover opportunities and plan their academic and professional futures.*
