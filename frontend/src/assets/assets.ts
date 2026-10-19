
import backgroundImg from "./images/background.png";
import img1 from "./images/image1.jpg";
import img2 from "./images/image2.jpg";
import img3 from "./images/image3.jpg";
import img4 from "./images/image4.jpg";
import img5 from "./images/image5.jpg";
import avatar from "./images/avatar.png"

export const assets = {
  backgroundImg,
  img1,
  img2,
  avatar
};

export const dummyUsers = [
  {
    id: "u1",
    name: "Alex Johnson",
    avatar: img1,
    online: false,
    unreadCount:1
  },
  {
    id: "u2",
    name: "Maya Lee",
    avatar: img2,
    online: false,
     unreadCount:3
  },
  {
    id: "u3",
    name: "Emily Carter",
    avatar: img3,
    online: true,
     unreadCount:0
  },
  {
    id: "u4",
    name: "Sophia Brown",
    avatar: img4,
    online: true,
     unreadCount:4
  },

  {
    id: "u6",
    name: "Aisha Bello",
    avatar: img5,
    online: true,
     unreadCount:0
  },
];

export const dummyMessages = [
  {
    id: "m1",
    senderId: "u1",
    receiverId: "u2",
    content: "Hey! How’s it going?",
    createdAt: "2026-02-05T10:00:00Z",
  },
  {
    id: "m2",
    senderId: "u2",
    receiverId: "u1",
    content: "All good! Just working on a project 😄",
    createdAt: "2026-02-05T10:01:10Z",
  },
  {
    id: "m3",
    senderId: "u1",
    receiverId: "u2",
    content: "Nice! Is it the chat app you mentioned?",
    createdAt: "2026-02-05T10:02:00Z",
  },
  {
    id: "m4",
    senderId: "u2",
    receiverId: "u1",
    content: "Yeah, using React and Socket.IO. It’s coming together.",
    createdAt: "2026-02-05T10:03:30Z",
  },
  {
    id: "m5",
    senderId: "u1",
    receiverId: "u2",
    content: "Love that stack. Real-time apps are fun.",
    createdAt: "2026-02-05T10:04:15Z",
  },
  {
    id: "m6",
    senderId: "u2",
    receiverId: "u1",
    content: "Facts 😂 I’ll show you once it’s done.",
    createdAt: "2026-02-05T10:05:00Z",
  },
]