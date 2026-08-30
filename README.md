# FFBuddy

A user-friendly CLI/~~TUI~~ wrapper around FFmpeg.

## Development

```bash
pnpm install
pnpm dev
```

## TODO:

- [ ] Tests
- [ ] Commands
  - [ ] Trim
    - [ ] General
    - [ ] No start or end point
    - [ ] Default names
  - [ ] Speed manipulation
  - [ ] Concat
    - [ ] Same files
    - [ ] Different files
    - [ ] Dynamically find out about differences
  - [ ] Convert
    - [ ] Change file extension
    - [ ] Change file video/audio codecs
  - [ ] Compress
    - [ ] Optimise file (e.g. lower the resolution)
    - [ ] Hard-limit bitrate (atomic option)
  - [ ] Effect (adding some effects like nocolors because why not)

  - [ ] Handle stuff within a file container
    - [ ] Delete audio
    - [ ] Extract audio
    - [ ] Add audio from separate file
    - [ ] Add/remove subtitles
      - [ ] Burn in permanent subtitles
- [ ] UI - CLI
  - [ ] Make it look acceptable
  - [ ] Convert to interactive if insufficent arguments
- [ ] ~~UI - TUI~~ WIP

## TODO

### v0.1
- [ ] CLI
    - [ ] help
    - [ ] version
    - [ ] error handler
- [ ] FFmpeg infrastructure
    - [ ] runner
    - [ ] ffprobe
    - [ ] process errors
- [ ] Commands
    - [ ] inspect
        - [ ] Format the output  
    - [ ] trim
        - [ ] Start + end given
        - [ ] Start given
        - [ ] End given
        - [ ] Invalid range
        - [ ] Standardize time formats
        - [ ] Output naming
- [ ] Tests

### v0.2
- [ ] Commands + Tests
    - [ ] Speed
    - [ ] Convert

### v0.3
- [ ] Commands + Tests
    - [ ] Compress
    - [ ] Concat

### v0.4
- [ ] Commands + Tests
    - [ ] Audio manipulation
    - [ ] Subtitles
    - [ ] Effects
### v0.5
- [ ] Interactive CLI

### v1.0
- [ ] Stable release
    - [ ] Test everything again
    - [ ] Learn the AUR guidelines
    - [ ] Publish to AUR
