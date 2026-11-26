# 2026-01-13T17:26:20Z

## Hyperware App Building Best Practices

The [Hyperware Book](https://book.hyperware.ai/getting_started/getting_started.html) is the best resource for understanding the architecture of Hyperware, but the docs there use an old userspace process model.
Our updated Hyperapps are more intuitive, allow async communication with other processes, and are designed with LLM-assisted coding in mind.
This brief guide describes how to get up and running building your Hyperapp as quickly as possible.

At a high-level, the steps are:

1. Get `kit`, the Hyperware development toolkit (think `cargo` for Hyperware),
2. Create a new project from a template using `kit`,
3. Write up a document describing your project,
4. Plug that document and the template README into your favorite coding agent,
5. Test your new Hyperapp on a "fake" or real node.

## Getting started

```bash
# 1. Get `kit`
cargo install --git https://github.com/hyperware-ai/kit --locked

# 2. Make template
kit n my-app-name -t hyperapp-skeleton --ui
```

3. Write a PRD.
   E.g., "Build me a chat app that only allows sending images.
   Store the images on Hyperware."
4. `claude`, `codex`, etc.
   Prompt like
   ```
   <PRD goes here>

   Read the README.md and other files as appropriate, then ask clarifying questions.
   ```
   It can be useful to clone a copy of [`hyperware_process_lib`](https://github.com/hyperware-ai/process_lib) and give the coding agent a path to it so it can see function signatures.
```bash
# 5. Test
## Build the app
kit build --hyperapp

## If necessary, have coding agent fix bugs until it compiles

## In another terminal, start a "fake" node to test the app: it will run on localhost:8080
kit boot-fake-node

## Start the Hyperapp on the fake node
kit start-package
```

## Deploying to a node

You can run a local "real" node using

```bash
kit boot-real-node --home ~/my-node-name
```
(which will run a real node at port 8080).

If you want to distribute your application to other users on the network using our decentralized App Store, follow the [publishing guide](https://book.hyperware.ai/kit/publish.html).

*Hosting update, May 2026.*
Sybil Technologies closed the hosted node service described in the original gist.
Existing users can [download their node archive](https://book.hyperware.ai/hosted-nodes.html).

## Appendix: Deps for Debian/Ubuntu

```bash
apt update
DEBIAN_FRONTEND=noninteractive apt install -y curl git build-essential pkg-config libssl-dev libclang-dev python3 python3-venv

curl https://sh.rustup.rs -sSf | sh -s -- -y
. ~/.bashrc
cargo install --git https://github.com/hyperware-ai/kit --locked
kit setup -d --non-interactive
. ~/.bashrc
```

## Appendix: Deps for macOS

```bash
xcode-select --install
brew install pkg-config llvm openssl@3 python@3.12 libusb

curl https://sh.rustup.rs -sSf | sh -s -- -y
. ~/.bashrc
cargo install --git https://github.com/hyperware-ai/kit --locked
kit setup -d --non-interactive
. ~/.bashrc
```

[Original gist on GitHub](https://gist.github.com/nick1udwig/2dc12ca98a107402c1fe13559da0b34f)
