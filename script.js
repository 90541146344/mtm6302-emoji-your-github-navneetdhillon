const emojis = [
  { code: 0x1F600 }, // 😀
  { code: 0x1F601 }, // 😁
  { code: 0x1F602 }, // 😂
  { code: 0x1F923 }, // 🤣
  { code: 0x1F60D }, // 😍
  { code: 0x1F62D }, // 😭
  { code: 0x1F618 }, // 😘
  { code: 0x1F621 }, // 😡
  { code: 0x1F47D }, // 👽
  { code: 0x1F4A9 }, // 💩
  { code: 0x1F680 }, // 🚀
  { code: 0x1F525 }, // 🔥
];

const gallery = document.getElementById("emoji-gallery");

emojis.forEach(emoji => {
  const emojiCard = document.createElement("div");
  emojiCard.className = "emoji-card";

  const emojiSpan = document.createElement("span");
  emojiSpan.className = "emoji";
  emojiSpan.innerHTML = `&#${emoji.code};`;

  const codeBlock = document.createElement("code");
  codeBlock.className = "code";
  codeBlock.textContent = emoji.code;

  emojiCard.appendChild(emojiSpan);
  emojiCard.appendChild(codeBlock);

  gallery.appendChild(emojiCard);
});
