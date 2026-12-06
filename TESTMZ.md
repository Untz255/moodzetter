MoodZetter Testing

1. Testing Strategy

______________________________

1.1 Overall Strategy

MoodZetter will be tested with unit, integration, system, and regression testing. Testing happens throughout development, not only at the end.

- **Unit testing:** each group member tests the individual functions and features they build, such as mood selection, mood mapping, board generation, music links, regenerate, and save.
- **Integration testing:** the group tests that features work together, such as a selected mood being mapped and then displayed correctly on the mood board.
- **System testing:** the group tests the complete application from the user's perspective, following the full flow from selecting a mood to using the generated board.
- **Regression testing:** after changes are made, previously working features are tested again to make sure nothing broke.

______________________________

1.2 Test Selection

Testing is mostly checking whether the app gives the expected result from a user's actions, using all four moods and a few unexpected actions. Some geneal testing is used during development to check individual functions and logic for bugs but every major feature has at least one test case.

______________________________

1.3 Adequacy Criterion

Test cases are sufficient when every major user-facing feature has at least one passing test and previously working features still pass after major changes.

______________________________

1.4 Bug Tracking

Bugs are tracked as GitHub issues. Each issue describes what happened, the steps to reproduce it, and the expected behavior. After fixing it, the feature is tested again for quality assurance. Commits help identify which change caused a problem during the workflow of the group.

______________________________

1.5 Technology and Tools

GitHub, Visual Studio Code, and manual testing in a web browser. If automated testing is added for later more advanced versions, a framework suited to the project's language will be used.

______________________________

2. Test Cases and Test Results

| Test Case # | Purpose | Steps | Expectation | Result | Pass/Fail |
|---|---|---|---|---|---|
| 01 | Verify home page loads | 1. Open app<br>2. Navigate to the home page | MoodZetter home page loads and displays the application title, instructions, and mood options | TBD | TBD |
| 02 | Verify Happy mood selection | 1. Open MoodZetter<br>2. Select Happy | Happy is successfully selected and the app proceeds using the Happy mood information | TBD | TBD |
| 03 | Verify Sad mood selection | 1. Open MoodZetter<br>2. Select Sad | Sad is successfully selected and the app proceeds using the Sad mood information | TBD | TBD |
| 04 | Verify Calm mood selection | 1. Open MoodZetter<br>2. Select Calm | Calm is successfully selected and the app proceeds using the Calm mood information | TBD | TBD |
| 05 | Verify Energetic mood selection | 1. Open MoodZetter<br>2. Select Energetic | Energetic is successfully selected and the app proceeds using the Energetic mood information | TBD | TBD |
| 06 | Verify mood mapping | 1. Select a mood<br>2. Generate the mood board | The selected mood is mapped to the correct aesthetic, colors, fonts, and other associated info | TBD | TBD |
| 07 | Verify mood board generation | 1. Select a mood<br>2. Generate the mood board | A mood board is generated and shown based on the selected mood | TBD | TBD |
| 08 | Verify mood board info | 1. Generate a mood board<br>2. Review the generated board | The board displays the expected colors, images, fonts, description, and other mood-related info | TBD | TBD |
| 09 | Verify music recommendation | 1. Select a mood<br>2. Generate the mood board<br>3. Locate music recommendation | A music recommendation is displayed based on the mood selected | TBD | TBD |
| 10 | Verify music link | 1. Generate a mood board<br>2. Click the music recommendation/link | The selected link opens the intended music or playlist source | TBD | TBD |
| 11 | Verify regenerate function | 1. Generate a mood board<br>2. Select Regenerate | A new version of the mood board is generated while maintaining the selected mood | TBD | TBD |
| 12 | Verify save function | 1. Generate a mood board<br>2. Select Save | The selected mood board is saved as a favorite or saved board | TBD | TBD |
| 13 | Verify download function | 1. Generate a mood board<br>2. Select Download | The mood board is downloaded successfully in the intended format | TBD | TBD |
| 14 | Verify complete user workflow | 1. Open MoodZetter<br>2. Select a mood<br>3. Generate the mood board<br>4. Review the information<br>5. Use Regenerate, Save, and Download<br>6. Open the music link | The complete workflow functions correctly without errors or broken features | TBD | TBD |
| 15 | Verify navigation | 1. Open the app<br>2. Navigate through the available pages and sections | Navigation works correctly and the user can move through the intended application flow without errors | TBD | TBD |
| 16 | Regression test after code changes | 1. Make a change to the app<br>2. Rerun previously successful test cases | Previously working features continue to function after the change | TBD | TBD |
| 17 | Verify different moods produce different results | 1. Generate a board for one mood<br>2. Generate a board for a different mood<br>3. Compare results | The mood boards reflect the characteristics of their selected moods rather than producing identical results | TBD | TBD |
| 18 | Verify application handles repeated interactions | 1. Select different moods multiple times<br>2. Generate and regenerate boards<br>3. Save or download boards | The app continues to respond correctly without crashing or displaying incorrect info | TBD | TBD |
| 19 | Verify buttons before a mood is chosen | 1. Open MoodZetter<br>2. Click Regenerate, Save, and Download without choosing a mood | The user is told to pick a mood first and the app does not crash | TBD | TBD |
