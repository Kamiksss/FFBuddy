import { Command } from "commander";

export default function registerInspectCommand(program: Command): void {
  program
    .command("inspect")
    .description("Inspect a media file")
    .action(() => {
      console.log("inspect command executed");
    });
}
