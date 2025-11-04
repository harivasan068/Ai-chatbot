// DOM Elements
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const toggleChat = document.getElementById("toggle-chat");
const floatingChatbot = document.getElementById("floating-chatbot");
const openChatBtn = document.getElementById("open-chat");

// Chatbot state
let isMinimized = false;

// Enhanced RIT knowledge base with comprehensive information
const botReplies = [
    {
        key: ["hi", "hello", "hey", "good morning", "good afternoon", "greetings"], 
        answer: "Hello! I am your RIT AI Helpdesk bot 🤖. Ask me anything about Rajalakshmi Institute of Technology - admissions, courses, placements, facilities, sports, or anything else!"
    },
    {
        key: ["about rit","about college","about you", "what is rit", "tell me about rit", "rit information"], 
        answer: "Rajalakshmi Institute of Technology (RIT) is an autonomous, NAAC A++ accredited engineering college in Chennai, affiliated with Anna University. Established in 2008, we offer B.E., B.Tech., M.E., and Ph.D. programs with world-class infrastructure and excellent placement records."
    },
    {
        key: ["admissions","eligibility","apply","admission", "how to join", "admission process", "how to get admission", "admission criteria"], 
        answer: "Admissions for UG/PG programs typically open in June each year. Eligibility follows Anna University norms. You can apply through our online portal or visit the campus. For specific requirements, contact the admissions office at +91-44-6718-1601."
    },
    {
        key: ["courses","departments","programmes","branches","ug","pg","ph.d", "programs", "degrees", "what courses", "engineering courses", "btech", "be", "mtech"], 
        answer: "RIT offers diverse programs:<br><br>" +
                "<strong>Undergraduate (B.E./B.Tech):</strong><br>" +
                "• Computer Science & Engineering (CSE)<br>" +
                "• CSE (AI/ML)<br>" +
                "• Computer & Communication Engineering<br>" +
                "• Electronics & Communication Engineering (ECE)<br>" +
                "• Mechanical Engineering<br>" +
                "• VLSI Design<br>" +
                "• Artificial Intelligence & Data Science<br>" +
                "• Computer Science and Business Systems<br>" +
                "• Biotechnology<br><br>" +
                "<strong>Postgraduate (M.E.):</strong><br>" +
                "• VLSI Design<br>" +
                "• Various other specializations<br><br>" +
                "<strong>Research:</strong><br>" +
                "• Ph.D. programs in multiple disciplines"
    },
    {
        key: ["placement","placements","jobs","recruitment","campus placement", "career", "companies", "salary", "package", "placement record", "job opportunities"], 
        answer: "RIT has an excellent placement record with dedicated placement cell support. We provide training in aptitude, technical skills, and soft skills. Our students get placed in top companies like TCS, Infosys, Wipro, Zoho, Amazon, and many more.<br><br>" +
                "<strong>Placement Officer:</strong><br>" +
                "📧 placement@ritchennai.edu.in<br>" +
                "📞 +91 7904271919"
    },
    {
        key: ["clubs","club","activities","student life", "extracurricular", "student clubs", "college clubs", "campus activities"], 
        answer: "RIT has vibrant student clubs including:<br>" +
                "• STEAM Club<br>" +
                "• IoT Club<br>" +
                "• CAM Club<br>" +
                "• Techsparks<br>" +
                "• YUVA Club<br>" +
                "• Rotaract Club<br>" +
                "• Maths Club<br>" +
                "• Infinitus<br>" +
                "• Fusion Language Club<br>" +
                "• Artist League<br>" +
                "• NERD PIXS (Photography)<br>" +
                "• Women Empowerment Cell<br>" +
                "• Podcast Club<br>" +
                "• National Service Scheme (NSS)"
    },
    {
        key: ["facility","facilities","campus","hostel","library","sports","transport", "infrastructure", "lab", "labs", "hostels", "campus facilities", "what facilities"], 
        answer: "RIT campus features:<br>" +
                "• Modern academic buildings with smart classrooms<br>" +
                "• Fully Wi-Fi enabled campus<br>" +
                "• Extensive library with digital resources<br>" +
                "• Separate hostels for boys and girls<br>" +
                "• Advanced laboratories in all departments<br>" +
                "• Sports grounds and indoor facilities<br>" +
                "• College transport services<br>" +
                "• Cafeteria and food courts<br>" +
                "• Medical center<br>" +
                "• Banking and ATM facilities"
    },
    {
        key: ["contact","address","reception","phone","mail", "email", "location", "where is rit", "how to contact", "college address"], 
        answer: "RIT Contact Information:<br><br>" +
                "📍 <strong>Address:</strong> Bangalore Highway Road, Kuthambakkam, Chennai, Tamil Nadu 600124<br>" +
                "📞 <strong>Phone:</strong> 044 6718 1601<br>" +
                "📧 <strong>Email:</strong> info@ritchennai.edu.in<br>" +
                "📱 <strong>Instagram:</strong> @ritchennai<br>" +
                "🌐 <strong>Website:</strong> www.ritchennai.edu.in"
    },
    {
        key: ["why rit","strengths","achievements","awards", "benefits", "advantages", "why choose rit", "what makes rit special"], 
        answer: "Why choose RIT?<br><br>" +
                "• NAAC A++ Accreditation<br>" +
                "• Autonomous Institution status<br>" +
                "• Excellent placement records<br>" +
                "• World-class infrastructure<br>" +
                "• AICTE & NBA approvals<br>" +
                "• 4-star MoE Innovation rating<br>" +
                "• Recent achievement: AICTE IDEA Lab Scheme funding<br>" +
                "• Highly qualified faculty<br>" +
                "• Strong industry connections"
    },
    {
        key: ["alumni", "placement history", "graduates", "former students", "rit alumni", "where do rit students work"], 
        answer: "RIT takes pride in our successful alumni working at renowned organizations including:<br>" +
                "• TCS<br>" +
                "• Ashok Leyland<br>" +
                "• Zoho<br>" +
                "• Virtusa<br>" +
                "• Hyundai<br>" +
                "• Lumax<br>" +
                "• LTI<br>" +
                "• Emerson<br>" +
                "• BorgWarner<br><br>" +
                "Many alumni have excelled in research, development, and entrepreneurship."
    },
    {
        key: ["fees","scholarship","financial aid", "fee structure", "tuition", "cost", "college fees", "fee payment"], 
        answer: "Fee structure varies by program and category (management/government quota). RIT offers scholarships as per government guidelines and merit-based awards. For specific fee information, contact the finance office or visit our website for detailed fee structures."
    },
    {
        key: ["testimonials","students","experience", "reviews", "feedback", "student experience", "what students say"], 
        answer: "RIT students consistently praise our vibrant learning environment, supportive faculty, and strong campus recruitment. Our alumni testimonials highlight successful careers launched from RIT. Visit our website or social media pages to see student stories and experiences."
    },
    {
        key: ["faculty", "professors", "teachers", "staff", "hod", "head of department", "teaching staff", "qualification of faculty"], 
        answer: "RIT has highly qualified faculty members with strong academic and industry backgrounds. Our student-faculty ratio ensures personalized attention. Faculty regularly participate in research, conferences, and industry collaborations to bring current knowledge to the classroom."
    },
    {
        key: ["events", "fest", "workshop", "seminar", "conference", "college events", "technical fest", "cultural fest"], 
        answer: "RIT hosts numerous events throughout the year:<br>" +
                "• Technical symposiums and hackathons<br>" +
                "• Cultural festivals<br>" +
                "• Industry expert workshops<br>" +
                "• National and international conferences<br>" +
                "• Sports tournaments<br>" +
                "• Entrepreneurship development programs<br>" +
                "• Community service initiatives"
    },
    {
        key: ["research", "projects", "innovation", "development", "r&d", "research at rit", "project work"], 
        answer: "RIT promotes strong research culture with:<br>" +
                "• Funded research projects<br>" +
                "• Industry collaborations<br>" +
                "• Student research initiatives<br>" +
                "• Patent filings<br>" +
                "• Research publications<br>" +
                "• Innovation and entrepreneurship development cell<br>" +
                "• Incubation center for startups"
    },
    {
        key: ["international", "global", "foreign", "abroad", "collaboration", "international programs", "foreign universities"], 
        answer: "RIT has international collaborations with universities abroad for:<br>" +
                "• Student exchange programs<br>" +
                "• Faculty development<br>" +
                "• Joint research projects<br>" +
                "• Cultural exchange<br>" +
                "• Global certification programs"
    },
    {
        key: ["calendar", "schedule", "academic calendar", "holidays", "academic schedule", "exam schedule"], 
        answer: "For the current academic calendar, semester schedules, and holiday lists, please check our official website or contact the academic office. The academic year typically runs from June to April with appropriate breaks."
    },
    {
        key: ["library", "books", "digital library", "resources", "study materials", "library facilities"], 
        answer: "RIT library offers:<br>" +
                "• Extensive collection of books and journals<br>" +
                "• Digital library resources<br>" +
                "• Online databases and e-journals<br>" +
                "• Reading rooms and study spaces<br>" +
                "• Research support services"
    },
    {
        key: ["hostel", "accommodation", "stay", "living", "hostel facilities", "boarding", "residence"], 
        answer: "RIT provides comfortable hostel facilities with:<br>" +
                "• Separate hostels for boys and girls<br>" +
                "• Wi-Fi connectivity<br>" +
                "• Nutritious food<br>" +
                "• Recreational facilities<br>" +
                "• Security and safety measures<br>" +
                "• Medical assistance<br>" +
                "• Convenient transportation"
    },
    {
        key: ["sports", "sport", "athletics", "games", "tournament", "football", "cricket", "basketball", "badminton", "kabaddi", "volleyball", "handball", "karate", "chess", "carom", "table tennis", "sports achievements", "sports facilities"], 
        answer: "RIT promotes sports for all-round student development:<br><br>" +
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
        key: ["thanks","thank you", "thankyou", "appreciate"], 
        answer: "You're welcome! 😊 Feel free to ask more about courses, placements, clubs, facilities, sports, or anything else about RIT. I'm here to help!"
    },
    {
        key: ["bye", "goodbye", "see you", "exit", "good bye"], 
        answer: "Thank you for chatting with RIT Helpdesk! Have a great day ahead. 🎓 Feel free to come back if you have more questions about our institute."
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

// Get bot response based on user input - FIXED VERSION
function getBotResponse(input) {
    input = input.toLowerCase().trim();
    
    // Handle empty input
    if (!input) {
        return "I'd love to help! Please type your question about RIT.";
    }
    
    console.log("User input:", input); // Debug log
    
    // Check for matches in the knowledge base
    for (const reply of botReplies) {
        for (const keyword of reply.key) {
            // Check if any keyword is found in the input
            if (input.includes(keyword)) {
                console.log("Matched keyword:", keyword, "with reply:", reply.answer.substring(0, 50) + "..."); // Debug log
                return reply.answer;
            }
        }
    }
    
    // If no specific match found, provide a helpful default response
    console.log("No specific match found, using default response"); // Debug log
    return "I understand you're asking about '" + input + "'. At RIT, we offer comprehensive information on academic programs, admissions process, campus facilities, placement opportunities, sports activities, and much more. Could you let me know which specific area you're interested in? I'll be happy to provide detailed information!";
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

if (openChatBtn) {
    openChatBtn.addEventListener("click", expandChat);
}

// Initialize chatbot with welcome message
window.onload = function () {
    setTimeout(() => {
        createMessage("Welcome to RIT AI Helpdesk! 🤖<br>I can help you with information about admissions, courses, placements, clubs, facilities, sports, events, faculty, research, and more. What would you like to know?", "bot");
    }, 1000);
};

// Make the askQuestion function available globally for quick questions
window.askQuestion = function(question) {
    userInput.value = question;
    sendMessage();
};