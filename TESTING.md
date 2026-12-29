# How to test on your Dell (one page)

You only need Chrome. Nothing to install.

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
- Your screen shows at most 60 frames per second, so if both libraries show 60 with one phone, the tests with many phones show which one has more room to spare.
