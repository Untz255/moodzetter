# moodzetter
MoodZetter

SWE 3313 — Group 6

Group Members

* Jin Pearson
* Machi Pippen
* JJ Potts
* Zach Porter
* Zoe Rucker

⸻

About the Project

MoodZetter is a personalized aesthetic mood-board application. Users select a mood, and the application generates a corresponding aesthetic based on that mood.

The goal of MoodZetter is to give users an easy way to turn how they are feeling into a visual aesthetic. The generated mood board can include colors, fonts, images, descriptions, and music recommendations.

Available Moods

* Happy
* Sad
* Calm
* Energetic

⸻

How MoodZetter Works

The basic user flow is:

1. User opens MoodZetter.
2. User selects a mood.
3. The selected mood is mapped to its corresponding aesthetic.
4. MoodZetter generates a personalized mood board.
5. The mood board displays aesthetic information such as colors, fonts, images, and descriptions.
6. A music recommendation is provided based on the selected mood.
7. The user can regenerate, save, or download the mood board.

⸻

Project Structure

MoodZetter/
│
├── index.html
├── style.css
├── script.js
│
└── README.md

index.html

Contains the main structure of the MoodZetter application, including:

* Header and branding
* Introduction/instructions
* Mood selection
* Mood board display
* Music recommendation section
* Regenerate, Save, and Download buttons

style.css

Contains the visual design and layout for the application.

The current design uses a:

* Black
* White
* Cream

color palette with an editorial/modern aesthetic and serif typography.

script.js

Contains the initial application interactions, including:

* Mood selection
* Tracking the selected mood
* Mood board placeholders
* Regenerate button
* Save button
* Download button

Additional functionality will be connected to these existing components as development continues.

⸻

Team Responsibilities

Zoe Rucker — Main UI / Integration

Responsible for the main page structure, navigation, styling, mood-selection interface, and integrating the team’s individual features.

Jin Pearson — Mood Mapping

Responsible for creating the logic that maps each selected mood to its associated aesthetic information, including colors, fonts, style, and descriptions.

JJ Potts — Mood Board Generation

Responsible for generating and displaying the mood board based on the selected mood and its associated information.

Machi Pippen — Save and Regenerate

Responsible for the Save and Regenerate functionality of the mood boards.

Zach Porter — Music and Links

Responsible for mood-based music recommendations and related clickable resources.

⸻

Development

The project is being developed using a shared GitHub repository.

Each group member should work on their assigned feature using a separate branch before merging changes into the main branch.

⸻

Testing

MoodZetter will use several levels of testing throughout development:

* Unit Testing — Testing individual functions and features.
* Integration Testing — Testing how individual features work together.
* System Testing — Testing MoodZetter as a complete application.
* Regression Testing — Retesting existing functionality after changes are made.

Testing will include the major user interactions, including:

* Selecting each mood
* Mapping moods correctly
* Generating a mood board
* Displaying mood-board information
* Music recommendations and links
* Regenerating a mood board
* Saving a mood board
* Downloading a mood board
* Navigating through the application
* Completing the full user workflow

⸻

Goal

The final version of MoodZetter should provide a simple and visually appealing experience where users can select how they feel and receive a personalized aesthetic mood board based on that mood.
