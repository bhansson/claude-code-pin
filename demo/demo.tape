# Run `vhs demo/demo.tape` from the repo root, then make the GIF:
# ffmpeg -i demo/raw.mp4 -vf "setpts=PTS/4,fps=6,scale=960:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=32:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" demo/pin.gif
# The GIF plays at 4x, so typing speeds here are 4x slower than they look.
Output demo/raw.mp4

Set Shell zsh
Set FontSize 16
Set Width 1600
Set Height 900
Set TypingSpeed 120ms
Set Theme "Catppuccin Mocha"

Hide
Type "cd ~/web && clear && env -u CLAUDE_CODE_CHILD_SESSION CLAUDE_CODE_NO_FLICKER=1 DISABLE_AUTOUPDATER=1 ~/.local/bin/claude --plugin-dir ~/web/claude-code-pin"
Enter
Sleep 10s
Show

Type "Give me a numbered checklist of 8 steps to launch a small online store. Keep each step to one line."
Enter
Wait+Screen@60s /done \d+:\d+/
Sleep 3s

# A second answer, so the checklist is no longer the latest.
Type "Which step takes the longest? One sentence."
Enter
Sleep 15s

# /pin lists both answers; 2 picks the checklist.
Type@500ms "/pin"
Sleep 2s
Enter
Sleep 6s
Type@500ms "2"
Sleep 5s

Type "Now explain step 1 in detail, with examples. Be thorough."
Enter
Sleep 40s

Sleep 4s
