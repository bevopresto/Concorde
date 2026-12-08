/* What changed, newest first. Shown in Settings > About. Add a new entry at the top on every release.
   Keep the wording friendly: this is for friends, not developers. */
window.Concorde = window.Concorde || {};
window.Concorde.changelog = [
  { v: '0.22.3', d: '2026-12-09', items: [
    'Fix: when you write a long message, the message box now becomes a rounded rectangle that grows with your text, instead of a stretched pill.' ] },
  { v: '0.22.2', d: '2026-12-09', items: [
    'Fix: the What’s new list in Settings → About was squashed to nothing. The real cause was layout, and it now shows properly.' ] },
  { v: '0.22.1', d: '2026-12-09', items: [
    'Fix: the What’s new list in Settings → About was blank. It is back.' ] },
  { v: '0.22.0', d: '2026-12-09', items: [
    'New: format your messages. **bold**, *italic*, ~~crossed out~~ and `code`. Select text and press Ctrl+B or Ctrl+I.',
    'New: Shift+Enter starts a new line in a message. Enter still sends.',
    'New: type : and a few letters (like :heart or :facep) to find any emoji, or search the emoji picker. :joy: typed in full works too.',
    'New: soundboard volume. A slider in the soundboard and in Settings lets you turn down what you hear. It starts lower than before.',
    'New: click the i on a shared screen to see its size, speed and bit rate.',
    'New: right-click in the message box for Cut, Copy, Paste and spelling suggestions.',
    'New: keyboard shortcuts. Ctrl+K search, Alt+Up/Down switch chat, Ctrl+Shift+M mute, Up edits your last message. Press Ctrl+/ to see them all.',
    'Fix: the sign-in screen no longer says the code has 6 digits.',
    'Fix: someone could show as Away in the chat but Offline in the side panel. They now match.',
    'Fix: the green share button no longer stays on after a screen share has stopped.' ] },
  { v: '0.21.15', d: '2026-12-08', items: [
    'Fix: photos and files in a chat no longer turn into broken pictures after Concorde has been running for several hours. Their private links are now renewed automatically.',
    'Fix: photos and files you send now keep their proper name and file type.' ] },
  { v: '0.21.14', d: '2026-12-05', items: [
    'Fix: in a group chat, long songs and game names no longer push the details panel off the edge. The Add people, Leave and Delete buttons stay inside it, and long lines slide so you can read them.' ] },
  { v: '0.21.13', d: '2026-11-22', items: [
    'New: when someone reacts to a message with a heart (❤️ 💖 💜 and the rest), floating hearts drift up the screen, just like /hearts. It plays for you when you add one and for everyone watching when a friend does.' ] },
  { v: '0.21.12', d: '2026-11-16', items: [
    'Fix: using Concorde on more than one computer no longer makes your status flip back to Away. Away is now decided across all your devices, and only when none of them has been used for 10 minutes.',
    'Fix: if Concorde marked you Away by itself, any device you come back to switches you back to Online.' ] },
  { v: '0.21.11', d: '2026-11-15', items: [
    'Fix: when Concorde marks you Away because you stepped out, it now puts you back to Online as soon as you return, even after a restart or if you only click the window.',
    'Better: Away now follows the whole computer, so using a game or other apps no longer counts as stepping away. It still waits 10 minutes.' ] },
  { v: '0.21.10', d: '2026-11-15', items: [
    'Fix: music (and games) are now picked up on their own, without turning the switch off and on. The music reader can no longer get stuck, and restarts itself if it goes quiet.',
    'New: Settings → Activity shows what Windows reports about your media apps, which makes it easy to see where a song is getting lost.' ] },
  { v: '0.21.9', d: '2026-11-15', items: [
    'Better: what you’re playing now sits in its own panel above your name card, with room for the whole song title. Your status message stays put.',
    'Better: switching from one music app to another is picked up properly.',
    'Better: a long song or status under someone’s name now slowly slides sideways so you can read all of it.',
    'Tidier: Change avatar and Use a GIF sit side by side in My profile.' ] },
  { v: '0.21.8', d: '2026-11-15', items: [
    'New: My profile now shows what Concorde sees you playing and listening to right now, so you can check it.' ] },
  { v: '0.21.7', d: '2026-11-15', items: [
    'New: Settings → Activity. Optionally show the game you’re playing and the music you’re listening to, under your name. Both are off by default, and you choose what’s shared.',
    'Games Concorde doesn’t know can be added by name in the same place.' ] },
  { v: '0.21.6', d: '2026-11-10', items: [
    'Better: if you were invited by email, signing in now recognises your invite, so you only pick a name. No second code to type.',
    'New: turn a quiet friend up past 100%, to 300%. Right-click them in a call and choose Adjust volume.',
    'New: “Unsend” in a message’s menu. For 10 minutes after you send something, you can take it back and it disappears for everyone, with no “Message deleted” note.',
    'Behind the scenes: photos and files from deleted messages are now cleared out of storage too.' ] },
  { v: '0.21.5', d: '2026-11-09', items: [
    'Behind the scenes: a test panel for trying out new app sounds. Nothing changes for you yet.' ] },
  { v: '0.21.4', d: '2026-11-09', items: [
    'New: add people to a group after it’s been made. Use “Add people” in the group’s details or right-click menu. Anyone in the group can add anyone, and new people can read the whole chat.',
    'Better: a “Message deleted” note now disappears after an hour.',
    'Better: if GitHub has a temporary hiccup, update checks try again by themselves before showing an error.' ] },
  { v: '0.21.3', d: '2026-11-09', items: [
    'New: a “Check for updates” button at the top of this About page.',
    'Better: Concorde now looks for updates every 30 minutes and when you come back to the window, instead of every 4 hours.',
    'Better: when an update check fails, the message now says what actually went wrong instead of always blaming your internet.' ] },
  { v: '0.21.2', d: '2026-11-09', items: [
    'New: the group owner can delete a group for everyone, from the group’s right-click menu or its details panel.',
    'Fixed: GIFs in the “Choose a GIF” picture picker no longer pile on top of each other.' ] },
  { v: '0.21.1', d: '2026-11-08', items: [
    'New: a “Use a GIF” button next to the photo button in My profile and in group settings. Pick from Our GIFs or GIPHY and use it as a moving picture (up to 2 MB).',
    'New: this About page, with the version number and a change log.',
    'Fixed: Strong noise removal now plays in both ears when you test your microphone, instead of just one.',
    'Fixed: tapping the same soundboard sound again restarts it instead of stacking copies on top of each other.' ] },
  { v: '0.21.0', d: '2026-11-08', items: [
    'New: Strong noise removal. In Settings > Voice & Video, a third microphone setting that cuts keyboards, fans and room hiss much harder. It runs on your own computer.',
    'New: a proper “Couldn’t load messages” message with a Try again button when your connection drops. It retries by itself when you’re back online.',
    'New: Library tab in Settings (for the owner) to add and remove custom emoji, GIFs and sounds without being in a call.',
    'Better: emoji sent on their own are centred, with a see-through bubble and a gradient outline.' ] },
  { v: '0.20.2', d: '2026-11-08', items: [
    'Bigger emoji in messages, reactions and pickers, all matched in size.',
    'The taskbar icon is now a peach colour so it’s easy to see in dark mode.',
    'Tower: finished items are tucked into a collapsed “Done” group.',
    'The emoji list in Settings is shorter so the window no longer needs a scrollbar.' ] },
  { v: '0.20.1', d: '2026-11-08', items: [
    'You can add an emoji to your status message and to group names, using the full emoji list.',
    'Profile pictures and group pictures can now be animated (GIF or animated WebP, up to 2 MB).',
    'The hover effect on links is softer.' ] },
  { v: '0.20.0', d: '2026-11-08', items: [
    'New: “Our GIFs”, a shared GIF library next to GIPHY.',
    'New: soundboard in calls. Tap the speaker button to play a short sound for everyone in the call.' ] },
  { v: '0.19.0', d: '2026-11-07', items: [
    'New: custom emoji. Use them in messages and reactions by name, like :partyblob:.',
    'New: celebration effects. React with 🎉 or 🎆, or type /confetti, /fireworks or /hearts.',
    'The tray icon menu has “Check for updates”.' ] }
];
