# How to test on your Dell

You only need Chrome. Nothing to install. Plug the Dell in, close other tabs, and press **F11** for full screen.

## Part 1: the game (Stage 2 and later)
1. Open Chrome, click the address bar, paste this and press Enter:
   `https://quizspill.github.io/space-joe/`
   - **You should now see** the title screen with **New game**.
   - If you see "404", wait 2 minutes and press F5.
2. Click **New game**.
   - **You should now see** the phone on the mat, the clock in the top left (it starts at 07:00), the date, "Summer", "Day 1", and **$100** at the top right.
   - Watch the clock for a few seconds: it goes up 1 game minute every real second.
3. Press **Esc**.
   - **You should now see** the pause menu, and the clock stops. Press **Esc** again (or click **Resume**) to carry on.
4. Test the end of the day without waiting 16 minutes:
   - Press **F3**. A small box appears in the bottom right (this is a testing tool only; it is hidden in the real game).
   - Click **Jump to 22:55** in that box, then press **F3** again to hide it.
   - Wait 5 seconds. **You should now see** a message at 23:00 saying Joe is too tired, with **Go to bed** and **Not yet**.
5. Click **Go to bed**.
   - **You should now see** a night scene over a small town, then a card for "Tuesday 8 June" with **Food -$5** and **Money $95**.
   - Click **Start the day**. The clock shows 07:00 again.
6. Saving:
   - Press **Esc**, click **Save now**. **You should see** "Saved".
   - Press **F5** to reload the page. Click **Continue**. **You should see** Day 2 and $95 again.
7. Backup of your save:
   - Press **Esc**, click **Export save file**. A file named like `space-joe-save-day-2.json` lands in your Downloads folder.
   - To load it later: on the title screen or in the pause menu, click **Import save file** and pick that file.
8. Settings: press **Esc**, click **Settings**. "Picture sharpness" (**Sharp**, **Balanced**, **Fast**) changes straight away. Use **Balanced** or **Fast** if the game ever feels slow.

## Part 2: the speed check (optional)

## A. Open the game page
1. On the Dell, open **Chrome**.
2. Click the address bar at the top, paste this, and press Enter:
   `https://quizspill.github.io/space-joe/bench/`  (the speed check; the game itself is at `https://quizspill.github.io/space-joe/`)
   - **You should now see** a dark page titled "Space game: Dell speed check" with the name of your graphics chip (it should mention Intel).
   - If you see "404" instead: GitHub Pages is not switched on yet, or it is still starting. Wait 2 minutes and press F5 to reload.
   - If you see a message that WebGPU is missing: type `chrome://gpu` in the address bar, press Enter, and check that the line "WebGPU" says "Hardware accelerated". Tell Claude what it says.

## B. Get ready (so the numbers are fair)
1. Plug the Dell into its charger (laptops slow down on battery).
2. Close other tabs and programs (games, video calls, streams).
3. Make Chrome full screen: press **F11**. (Press F11 again later to leave full screen.)

## C. Run the speed test
1. Click **"Run the full speed test"**.
2. Do not touch the mouse or keyboard. The page reloads itself 8 times (a line at the top counts "Test 1 of 8", "Test 2 of 8" and so on). That is normal. It takes about 90 seconds.
   - **You should now see** phones on a grey-green mat, the camera slowly turning, and a small readout in a corner showing numbers.
3. When it finishes, **you should see** a results table.
4. Click the big **"Copy results"** button. **You should see** "Copied!".
5. Go to your chat with Claude, click in the message box, press **Ctrl+V** to paste, and send it.

## D. Look around (optional)
- Click **"View the phone"**.
- Hold the left mouse button and move the mouse to turn the camera. Scroll the mouse wheel to zoom.
- Press **F3** to show or hide the small frame-rate readout (it is hidden in the real game; it is a tool for testing).
- Click **"Back"** to return.

## What the numbers mean
- **fps** = frames per second, how smooth it looks. The goal on the Dell is about **30 or more**.
- Your screen shows at most 60 frames per second, so 60 with one phone is the best it can show. The tests with many phones show how much room there is to spare.
