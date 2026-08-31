# FFBuddy

A user-friendly CLI/~~TUI~~ wrapper around FFmpeg.

## Development

```bash
pnpm install
pnpm dev
```

## TODO

### v0.1

- [ ] CLI
  - [ x ] help
  - [ x ] version
  - [ ] error handler
- [ ] FFmpeg infrastructure
  - [ ] runner
  - [ x ] ffprobe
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
