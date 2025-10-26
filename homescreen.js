const exitButtonElement = document.getElementsByClassName("exitButton")[0];
exitButtonElement.onclick = () => {
  window.location.replace("index.html");
};

const chatListContainerElm = document.querySelector(".chat-list");
const addChatbtnElm = document.getElementsByClassName("addChatbtn")[0];

addChatbtnElm.onclick = () => {
  const chatListItem = document.createElement("div");
  const profileIcon = document.createElement("img");
  profileIcon.src = "https://i.pravatar.cc/50?img=1";
  profileIcon.className='chat img';
  const chatInfo = document.createElement("div");
  chatInfo.className='chat-info';
  const chatHeader = document.createElement("div");
  chatHeader.className='chat-header';
  const nameSpanElement = document.createElement("span");
  nameSpanElement.textContent = "Venu";
  const timeSpanElement = document.createElement("span");
  timeSpanElement.textContent = "10.24AM";
  const messageElement = document.createElement("div");
  messageElement.className='message';
  messageElement.textContent = "Hi how are you";
  chatHeader.appendChild(nameSpanElement);
  chatHeader.appendChild(timeSpanElement);
  chatInfo.appendChild(chatHeader);
  chatInfo.appendChild(messageElement);
  chatListItem.appendChild(profileIcon);
  chatListItem.appendChild(chatInfo);
  const newItem = chatListItem.cloneNode(true);
  const chatListItemContainer = document.createElement("div");
  chatListItemContainer.appendChild(chatListItem);
  console.log("clicked");
  chatListContainerElm.appendChild(chatListItemContainer);
  console.log(newItem);
};
