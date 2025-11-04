// DOM Elements
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const toggleChat = document.getElementById("toggle-chat");
const floatingChatbot = document.getElementById("floating-chatbot");
const openChatBtn = document.getElementById("open-chat");

// Chatbot state
let isMinimized = false;

// Customized RIT knowledge base with enhanced sports information
const botReplies = [
    {
        key: ["hi", "hello", "hey"], 
        answer: "Hello! I am your RIT AI Helpdesk bot 🤖. Ask me anything about Rajalakshmi Institute of Technology."
    },
    {
        key: ["about rit","about college","about you"], 
        answer: "RIT is an autonomous, NAAC A++ engineering college in Chennai, affiliated with Anna University, offering accredited B.E., B.Tech., M.E., and Ph.D. programs."
    },
    {
        key: ["admissions","eligibility","apply","admission"], 
        answer: "Admissions for UG/PG open each June. Courses require eligibility as per Anna University norms. Visit the RIT website or contact the admissions office for more!"
    },
    {
        key: ["courses","departments","programmes","branches","ug","pg","ph.d"], 
        answer: "RIT offers programs in: B.E. Computer Science & Engineering (CSE), CSE (AI/ML), Computer & Communication, ECE, Mechanical, VLSI, B.Tech AI & DS, CSBS, Biotech, M.E. ECE (VLSI), and Ph.D. in various fields."
    },
    {
        key: ["placement","placements","jobs","recruitment","campus placement"], 
        answer: "RIT Placement Cell supports strong campus recruitment, training in aptitude, technical and soft skills. Contact Placement Officer (placement@ritchennai.edu.in, +91 7904271919) for more."
    },
    {
        key: ["clubs","club","activities","student life"], 
        answer: "Major RIT clubs: STEAM, IoT, CAM, Techsparks, YUVA, Rotaract, Maths, Infinitus, Fusion Language, Artist League, Photography (NERD PIXS), Women Empowerment, Podcast, National Service Scheme (NSS), and more."
    },
    {
        key: ["facility","facilities","campus","hostel","library","sports","transport"], 
        answer: "RIT has modern academic buildings, smart classrooms, full internet, a great library, well-equipped hostels for boys and girls, sports grounds, transport, and advanced labs."
    },
    {
        key: ["contact","address","reception","phone","mail"], 
        answer: "RIT Address: Bangalore Highway Road, Kuthambakkam, Chennai, Tamil Nadu 600124. Ph: 044 6718 1601. Insta: @ritchennai. General email: info@ritchennai.edu.in"
    },
    {
        key: ["why rit","strengths","achievements","awards"], 
        answer: "RIT is known for high placement rates, top accreditations, world-class infrastructure, AICTE & NBA approvals, and 4-star MoE Innovation rating. Recent achievement: AICTE IDEA Lab Scheme funding."
    },
    {
        key: ["alumni", "placement history"], 
        answer: "Proud alumni work at TCS, Ashok Leyland, Zoho, Virtusa, Hyundai, Lumax, LTI, Emerson, BorgWarner, and more. Many have excelled in research and development."
    },
    {
        key: ["fees","scholarship","financial aid"], 
        answer: "Fee structure differs by course. Scholarships available as per government guidelines and merit. Contact finance office for specific queries."
    },
    {
        key: ["testimonials","students","experience"], 
        answer: "RIT students praise the vibrant learning environment, caring faculty, and strong campus recruitment. See our testimonials for alumni stories."
    },
    {
        key: ["sports", "sport", "athletics", "games", "tournament", "football", "cricket", "basketball", "badminton", "kabaddi", "volleyball", "handball", "karate"], 
        answer: "RIT promotes sports for all-round student growth. We have:<br><br>" +
                "<strong>Indoor Facilities:</strong> Chess, Carom, Table Tennis, Badminton<br>" +
                "<strong>Outdoor Facilities:</strong> Volleyball, Football, Cricket, Kho-Kho, Kabaddi<br><br>" +
                "<strong>Notable Achievements:</strong><br>" +
                "• G Vineeth Prakash (ECE) participated in 73rd National Football Championship (2018-19)<br>" +
                "• State level RPL (Rajalakshmi Premier League) in Oct 2018 with 650 participants<br>" +
                "• Mini marathon event in Sep 2018 with chief guest Mr. M. Subramanian<br>" +
                "• Anna University Zone-2 Kabaddi tournament (Sep 2018) - our team secured 4th, and A Alexander (Mechanical) was best player<br>" +
                "• Dr. MGR trophy at Sathyabama University - cricket team 4th, led by A.V. R Apiyrupan (Mechanical)<br>" +
                "• M Prakash kumar (ECE) won 1st in Kata and Kumite at National Karate championship<br>" +
                "• R Hariharan (Mechanical) participated in All India Senior Ranking Badminton tournament<br>" +
                "• K Centhil Kumaran (Mechanical) selected for National handball tournament<br>" +
                "• Handball and ball badminton teams secured 3rd at Rajalakshmi Engineering college<br>" +
                "• Football, cricket, basketball teams reached quarter finals in zonal events<br>" +
                "• Basketball team runners-up at ROTO OLYMPICS (March 2019) led by J Jacob Israel (ECE)"
    },
    {
        key: ["thanks","thank you"], 
        answer: "You're welcome! 😊 Feel free to ask more about courses, placements, clubs, sports, or the RIT campus."
    },
    {
        key: [], 
        answer: "Sorry, I didn't get that. Please ask about admissions, courses, placements, clubs, facilities, sports, or contacts at RIT!"
    }
];

// Create message in chat
function createMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = "message " + (sender === "user" ? "user-message" : "bot-message");
    msg.innerHTML = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Get bot response based on user input
function getBotResponse(input) {
    input = input.toLowerCase();
    for (const r of botReplies) {
        if (r.key.some(k => input.includes(k))) return r.answer;
    }
    return botReplies[botReplies.length - 1].answer;
}

// Send user message and get bot response
function sendMessage() {
    const msg = userInput.value.trim();
    if (!msg) return;
    
    createMessage(msg, "user");
    userInput.value = "";

    setTimeout(() => {
        const botResponse = getBotResponse(msg);
        createMessage(botResponse, "bot");
    }, 400);
}

// Toggle chat window
function toggleChatWindow() {
    isMinimized = !isMinimized;
    floatingChatbot.classList.toggle("minimized", isMinimized);
    toggleChat.textContent = isMinimized ? "+" : "−";
    
    if (!isMinimized) {
        userInput.focus();
    }
}

// Expand chat window
function expandChat() {
    if (isMinimized) {
        toggleChatWindow();
    }
    userInput.focus();
}

// Event listeners
sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") sendMessage();
});

toggleChat.addEventListener("click", toggleChatWindow);

openChatBtn.addEventListener("click", expandChat);

// Initialize chatbot with welcome message
window.onload = function () {
    setTimeout(() => {
        createMessage("Welcome to RIT AI Helpdesk! 🤖<br>Ask about admissions, courses, placements, clubs, facilities, sports, or contacts.", "bot");
    }, 1000);
};