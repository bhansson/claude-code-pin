# Run `vhs demo/demo.tape` from the repo root, then make the GIF:
# ffmpeg -i demo/raw.mp4 -vf "setpts=PTS/4,fps=6,scale=960:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=32:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" demo/pin.gif
Output demo/raw.mp4

Set Shell zsh
Set FontSize 16
Set Width 1600
Set Height 900
Set TypingSpeed 40ms
Set Theme "Catppuccin Mocha"

Hide
Type "cd ~/web && clear && env -u CLAUDE_CODE_CHILD_SESSION CLAUDE_CODE_NO_FLICKER=1 ~/.local/bin/claude --plugin-dir ~/web/claude-code-pin"
Enter
Sleep 10s
Show

Type "Give me a numbered checklist of 8 steps to launch a small online store. Keep each step to one line."
Enter
Sleep 25s

Type "Now explain step 1 in detail, with examples. Be thorough."
Enter
Sleep 40s

# Without pin, the checklist has scrolled out of view. Pin it after asking again.
Type "Repeat the checklist exactly as before."
Enter
Sleep 20s

Type "/pin"
Enter
Sleep 3s

Type "Explain step 2 in detail, with examples. Be thorough."
Enter
Sleep 40s

Sleep 4s
