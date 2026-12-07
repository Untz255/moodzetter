MoodZetter Testing

1. Testing Strategy

1.1 Overall Strategy

MoodZetter will be tested using a combination of unit testing, integration testing, system testing, and regression testing.

Unit Testing: Individual functions and components will be tested to ensure they work as intended.

Integration Testing: Related components will be tested together to ensure information is passed correctly between them.

System Testing: The complete application will be tested to verify that all features work together as expected.

Regression Testing: Previously implemented features will be retested after code changes to ensure existing functionality has not been affected.

1.2 Test Selection

Test cases were selected to cover the application's main features and typical user interactions. Testing includes selecting all four moods, generating and regenerating mood boards, displaying music recommendations, saving boards, downloading boards, and managing saved boards.

Additional test cases cover repeated interactions, browser refreshes, and actions performed before selecting a mood.

Testing will be conducted throughout development, with each major feature receiving at least one dedicated test case.

1.3 Adequacy Criterion

Testing is considered adequate when every major user-facing feature has been tested and performs as expected.

The application should also successfully complete the main user workflow without crashing or producing unintended results. Regression testing should confirm that previously implemented features continue to function after updates.

Any identified issues will be documented and evaluated.

1.4 Bug Tracking

Issues discovered during testing will be documented using GitHub Issues.

Each issue should include:

A description of the problem.

Steps required to reproduce the issue.

Expected behavior.

Actual behavior.

Testing results after the issue has been addressed.

GitHub commits will also be used to track code changes and identify updates made to address issues.

1.5 Technology and Tools

The following tools will be used during development and testing:

Visual Studio: Used to develop and modify the application's source code.

Web Browser: Used to run the application and perform manual testing.

GitHub: Used for version control, tracking changes, and documenting issues.

Browser Developer Tools: Used to inspect application behavior and identify errors when necessary.

2. Test Cases and Test Results

| Test Case # | Purpose | Steps | Expectation | Result | Pass/Fail |
|---|---|---|---|---|---|
| 01 | Verify home page loads | 1. Open MoodZetter | The home page loads successfully and displays the application title, instructions, mood options, mood board area, and action buttons | Home page loaded successfully and displayed all expected elements | PASS |
| 02 | Verify Happy mood selection | 1. Open MoodZetter<br>2. Select Happy | Happy is successfully selected and the app proceeds using the Happy mood information | Happy mood selected successfully and displayed the corresponding mood board and music recommendation | PASS |
| 03 | Verify Sad mood selection | 1. Open MoodZetter<br>2. Select Sad | Sad is successfully selected and the app proceeds using the Sad mood information | Sad mood selected successfully and displayed the corresponding mood board and music recommendation | PASS |
| 04 | Verify Calm mood selection | 1. Open MoodZetter<br>2. Select Calm | Calm is successfully selected and the app proceeds using the Calm mood information | Calm mood selected successfully and displayed the corresponding mood board and music recommendation | PASS |
| 05 | Verify Energetic mood selection | 1. Open MoodZetter<br>2. Select Energetic | Energetic is successfully selected and the app proceeds using the Energetic mood information | Energetic mood selected successfully and displayed the corresponding mood board and music recommendation | PASS |
| 06 | Verify mood mapping | 1. Select a mood<br>2. Generate the mood board | The selected mood is mapped to the correct aesthetic, colors, fonts, and other associated info | All four moods mapped correctly to their associated aesthetics, colors, fonts, and descriptions | PASS |
| 07 | Verify mood board generation | 1. Select a mood<br>2. Generate the mood board | A mood board is generated and shown based on the selected mood | Mood boards generated and displayed correctly for the selected moods | PASS |
| 08 | Verify mood board info | 1. Generate a mood board<br>2. Review the generated board | The board displays the expected colors, images, fonts, description, and other mood-related info | All five mood board sections displayed correctly, including aesthetic, description, fonts, colors, and image placeholders | PASS |
| 09 | Verify music recommendations | 1. Select each available mood<br>2. Review the music recommendation | Each mood displays an appropriate music recommendation | All four moods displayed their corresponding music recommendations | PASS |
| 10 | Verify Spotify link | 1. Select a mood<br>2. Locate the music recommendation<br>3. Click the Spotify link | The Spotify link opens the intended destination | Music link successfully opened the intended Spotify destination | PASS |
| 11 | Verify regenerate functionality | 1. Select a mood<br>2. Click Regenerate<br>3. Review the updated board | A new mood board is generated while maintaining the selected mood | Regenerate produced a new mood board while maintaining the selected mood | PASS |
| 12 | Verify save functionality | 1. Select a mood<br>2. Click Save<br>3. Review the Saved Mood Boards section | The current mood board is saved and appears in the Saved Mood Boards section | Mood board saved successfully and appeared as a saved card | PASS |
| 13 | Verify download functionality | 1. Select a mood<br>2. Click Download<br>3. Open the downloaded file | The mood board downloads successfully and the file opens correctly | Mood board downloaded successfully and the downloaded file opened correctly | PASS |
| 14 | Verify complete user workflow | 1. Open MoodZetter<br>2. Select a mood<br>3. Generate and regenerate a board<br>4. Save the board<br>5. Download the board<br>6. Open the music link | All major application features work together successfully throughout the workflow | Complete workflow performed successfully without identified issues | PASS |
| 15 | Verify application navigation | 1. Open MoodZetter<br>2. Navigate through the application sections<br>3. Review the available features | All application sections are accessible and navigation works correctly | All application sections were accessible and navigation worked correctly | PASS |
| 16 | Verify regression after updates | 1. Run the application after code updates<br>2. Retest previously implemented features | Previously implemented features continue to function after updates | Previously implemented features continued to function with no regressions identified | PASS |
| 17 | Verify different mood boards | 1. Select each available mood<br>2. Compare the generated boards | Different moods produce distinct boards with appropriate aesthetics, descriptions, colors, and fonts | Different moods produced distinct mood boards with appropriate information | PASS |
| 18 | Verify repeated interactions | 1. Select different moods repeatedly<br>2. Regenerate boards multiple times<br>3. Save and download boards<br>4. Open and delete saved boards | The application handles repeated interactions without crashing or producing unintended results | Repeated interactions completed successfully without identified errors | PASS |
| 19 | Verify buttons before mood selection | 1. Open MoodZetter<br>2. Click Regenerate before selecting a mood<br>3. Click Save before selecting a mood<br>4. Click Download before selecting a mood | The application handles these actions safely without crashing or performing unintended actions | Application did not crash or perform unintended actions; however, no feedback message was displayed | FAIL |
| 20 | Verify saved boards display | 1. Select a mood<br>2. Save the mood board<br>3. Review the Saved Mood Boards section | The saved board appears and displays its aesthetic, description, mood, and saved date | Saved board appeared correctly and displayed the expected information | PASS |
| 21 | Verify saved boards persist after refresh | 1. Save a mood board<br>2. Refresh the browser<br>3. Review the Saved Mood Boards section | Previously saved mood boards remain available after refreshing the browser | Saved mood boards remained available after browser refresh | PASS |
| 22 | Verify opening a saved board | 1. Save a mood board<br>2. Locate the saved board<br>3. Click Open | The original saved mood board is restored with its original aesthetic, description, colors, and fonts | Original saved board restored correctly with its original information | PASS |
| 23 | Verify saved music recommendation | 1. Save a mood board<br>2. Click Open on the saved board<br>3. Review the music recommendation | The saved board restores its original music description, song, artist, and link | Original music description, song title, artist, and link were restored correctly | PASS |
| 24 | Verify deleting a saved board | 1. Save a mood board<br>2. Locate the saved board<br>3. Click Delete | The selected saved board is removed from the Saved Mood Boards section | Selected saved board was deleted successfully and disappeared from the section | PASS |
| 25 | Verify empty saved boards section | 1. Delete all saved mood boards<br>2. Review the Saved Mood Boards section | An appropriate empty-state message is displayed when no boards are saved | The message "Your saved mood boards will appear here!" displayed correctly | PASS |
| 26 | Verify multiple saved boards | 1. Generate and save multiple mood boards<br>2. Review the Saved Mood Boards section | Multiple saved boards appear as separate cards with their correct information | Multiple saved boards appeared as separate cards and displayed the correct information | PASS |
| 27 | Verify saved board independence | 1. Generate and save a mood board<br>2. Generate another board<br>3. Regenerate the new board<br>4. Reopen the original saved board | Changes to newly generated boards do not alter previously saved mood boards | Original saved board remained unchanged after generating and regenerating other boards | PASS |

3. Testing Summary

A total of 27 test cases were conducted to evaluate MoodZetter's functionality.

Total Test Cases: 27

Passed: 26

Failed: 1

Pass Rate: 96.3%

The testing process confirmed that the application's major features function as expected. Mood selection, mood board generation, music recommendations, regeneration, downloading, saving, and saved board management were all tested successfully.

Test Case 19 was marked as failed because the application does not display a feedback message when the Regenerate, Save, or Download buttons are clicked before a mood is selected. However, the application did not crash or perform any unintended actions.

This issue was considered a minor usability limitation and was not addressed during the current testing phase.

Overall, the testing results indicate that MoodZetter meets the expected functionality for its major features and successfully supports the intended user workflow.
