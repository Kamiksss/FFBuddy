{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs = { nixpkgs, ... }:
  let
     system = "x86_64-linux";
     pkgs = nixpkgs.legacyPackages.${system};
     pm = pkgs.writeShellScriptBin "pm" ''
        exec ${pkgs.pnpm_11}/bin/pnpm "$@"
      '';
  in {
    devShells.${system}.default = pkgs.mkShell {
      packages = with pkgs; [
        nodejs_24
        pnpm_11
        pm
      ];
    };
  };
}