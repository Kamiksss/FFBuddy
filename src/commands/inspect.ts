import { Command } from "commander";
import { probe } from "../ffmpeg/ffprobe.js";
import { parseMediaInfo } from "../media/parser.js";
import { formatMediaInfo } from "../media/formatter.js";

export default function registerInspectCommand(program: Command): void {
  program
    .command("inspect")
    .description("Inspect a media file")
    .argument("<file>", "path to the media file")
    .action(async (file: string) => {
      const probeResult = await probe(file);
      const mediaInfo = parseMediaInfo(probeResult);

      console.log(formatMediaInfo(mediaInfo))
    });
}
