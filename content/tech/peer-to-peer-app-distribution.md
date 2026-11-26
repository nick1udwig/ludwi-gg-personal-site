# 2023-09-05T16:43:40Z

## A Design for Peer-to-Peer App Distribution

## Vision

Applications are registered on-chain.
App store/aggregator is backed by chain for security (think: chain version of signing a binary) & off-chain for storage & distribution of files.

## Flows

### Publish

1. Dev app.
2. Compile app.
3. Specify metadata re: default configuration of app (e.g., consider file-transfer: we want to start client & server, registering they can start client_worker & server_worker).
4. Submit app to signed & distro app.
   Handles signed app, hashing, sending tx to chain, and advertising our node as distributor of app (i.e. messaging store/aggregator).
5. Others should also be able to distribute.
   For security, always check hashes aginst chain so we can safely DL from alternative sources.
   This ends up looking something like choosing to seed a torrent.
   E.g., when you DL you can check a box to seed -> you register with app store/aggregator and now store/aggregator will direct some DL requests to you.

### Download

1. App store/aggregator provides feed of apps & search.
2. Click into app: see app page with images, title, description, distributor, versions(?), payment(?), download button.
3. Click download ->
   1. Get the file from one of the seeders.
   2. Check files against claims made on chain (hashes, sigs, etc).
   3. Start files according to default configuration.
      An alternative here is like app store on phone: a button to "Open" app after DL completes.
      This indicates (at least) two types of apps: an app that is only "on" when it is displaying stuff on screen and an app that is always "on".
      file-transfer is an example of "always on".
      A single player Pokemon-type game is an example of only "on" when displaying.

## Tools to build MVP

1. PM
2. file transfer
3. file system
4. explorer
5. HTTP stuff

## What does MVP contain?

Off-chain stuff, built in a stepwise manner.

App distro contains a more general "distribute/download files" flow.
E.g., define a "package" of files to distribute, make them available, and then advertise (or not).
App distro is just a couple extra steps at the end to confirm files & install according to default configuration.

## System components

1. `vfs`, documented elsewhere.
2. `distributor`.
3. Hooks into PM to make package distro system into app distro system (e.g. call package distro via these hooks, which, when files have been received, check hashes & then install according to default configuration file).
4. OTA system.
5. Chain hooks, for adding tx asserting about app package & for checking those txs.

## `distributor` uses a vfs_worker

In group call today, 230905, the idea of process-specific VFSs came up.
`distributor` would be a case where such a vfs_worker would be needed.
Packages are sets of files (perhaps with dir hierarchy) that are distributed as a unit: very natural to be represented within a vfs.

[Original gist on GitHub](https://gist.github.com/nick1udwig/6212607d28924699e22e9b06302d8096)
