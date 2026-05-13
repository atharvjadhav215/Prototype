import { useState, useRef, useEffect } from "react";
import { 
  Search, Plus, MapPin, MoreVertical, Phone, Video, 
  ArrowLeft, Send, Paperclip, Mic, Image as ImageIcon,
  LogOut, X, Users, File, Sparkles, MessageCircle
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const MOCK_COMMUNITIES = [
  { id: 1, name: "Maharashtra Farmers", members: 1240, topic: "Regional Discussions", icon: "🌾", active: true },
  { id: 2, name: "Organic Farming Network", members: 876, topic: "Organic Practices", icon: "🌿", active: false },
  { id: 3, name: "Vegetable Growers Club", members: 543, topic: "Vegetable Crops", icon: "🥦", active: false },
  { id: 4, name: "Market Price Alerts", members: 2100, topic: "Daily APMC Prices", icon: "📈", active: false },
];

const INITIAL_MESSAGES = {
  1: [
    { id: 101, sender: "Ramesh Kumar", content: "Has anyone started sowing Kharif crops yet? The rain seems delayed.", time: "10:30 AM", isMe: false },
    { id: 102, sender: "You", content: "Not yet Ramesh. Waiting for the first good shower. IMD predicted it next week.", time: "10:35 AM", isMe: true },
    { id: 103, sender: "Priya Devi", content: "I've started field preparation. Will sow next week.", time: "11:00 AM", isMe: false },
  ],
  2: [
    { id: 201, sender: "Suresh Patil", content: "What is the best natural alternative for urea?", time: "09:00 AM", isMe: false },
    { id: 202, sender: "You", content: "You can try Jeevamrutha or vermicompost. They work wonders for soil health over time.", time: "09:15 AM", isMe: true },
  ],
  3: [],
  4: [
    { id: 401, sender: "System", content: "Onion prices at Nashik APMC: ₹1200 - ₹1800/qtl today.", time: "08:00 AM", isMe: false },
  ]
};

export default function CommunityPage() {
  const navigate = useNavigate();
  const [mobileView, setMobileView] = useState("list"); // "list" or "chat"
  
  const [groups] = useState(MOCK_COMMUNITIES);
  const [selectedGroup, setSelectedGroup] = useState(null);
  
  const [messages, setMessages] = useState({});
  const [newMessage, setNewMessage] = useState("");

  const messagesEndRef = useRef(null);

  // Modals
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showMembersModal, setShowMembersModal] = useState(false);

  useEffect(() => {
    // Initialize mock messages
    setMessages(INITIAL_MESSAGES);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selectedGroup]);

  const handleGroupClick = (group) => {
    setSelectedGroup(group);
    setMobileView("chat");
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedGroup) return;

    const newMsg = {
      id: Date.now(),
      sender: "You",
      content: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute:'2-digit' }),
      isMe: true
    };

    setMessages(prev => ({
      ...prev,
      [selectedGroup.id]: [...(prev[selectedGroup.id] || []), newMsg]
    }));
    
    setNewMessage("");
  };

  const handleFileUpload = (e) => {
    if (!e.target.files.length) return;
    toast.success("File attached! (Mock)");
  };

  const [isRecording, setIsRecording] = useState(false);

  const startRecording = () => {
    setIsRecording(true);
  };

  const stopRecording = () => {
    setIsRecording(false);
    toast.success("Voice note sent! (Mock)");
    const newMsg = {
      id: Date.now(),
      sender: "You",
      content: "Voice Message (0:05)",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute:'2-digit' }),
      isMe: true,
      messageType: "audio"
    };
    setMessages(prev => ({
      ...prev,
      [selectedGroup.id]: [...(prev[selectedGroup.id] || []), newMsg]
    }));
  };

  return (
    <div className="h-[calc(100vh-4rem)] bg-gradient-to-br from-[#f4fdf8] to-emerald-50 overflow-hidden">
      <div className="h-full flex gap-4 mx-4 overflow-hidden py-4">
        
        {/* Sidebar (Group List) */}
        <div
          className={`${
            mobileView === "list" ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0 fixed md:relative w-full md:w-80 lg:w-96 bg-white/80 backdrop-blur-xl rounded-3xl border border-emerald-100/50 shadow-xl h-full transition-transform duration-300 z-30 flex flex-col overflow-hidden shrink-0`}
        >
          {/* Sidebar Header */}
          <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6 rounded-t-3xl flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Communities</h1>
            </div>
            <button 
               onClick={() => navigate("/communities/request")}
               className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2.5 rounded-xl transition-all duration-300 hover:scale-110 shadow-lg"
               title="Request New Community"
            >
              <Plus size={20} />
            </button>
          </div>

          {/* Group List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2" style={{ scrollbarWidth: "thin" }}>
             {groups.map((group) => {
               const isSelected = selectedGroup?.id === group.id;
               return (
                <button
                  key={group.id}
                  onClick={() => handleGroupClick(group)}
                  className={`w-full p-4 flex items-center gap-3 transition-all duration-300 rounded-2xl hover:scale-[1.02] ${
                    isSelected
                      ? "bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-400 shadow-md"
                      : "hover:bg-emerald-50/50 border-2 border-transparent hover:border-emerald-200"
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex-shrink-0 overflow-hidden flex items-center justify-center font-bold text-2xl shadow-sm ${
                    isSelected ? "ring-2 ring-emerald-400 bg-white" : "bg-emerald-50"
                  }`}>
                    {group.icon}
                  </div>
                  
                  <div className="flex-1 text-left min-w-0">
                    <h3 className={`font-bold text-sm mb-1 truncate ${
                      isSelected ? "text-emerald-700" : "text-gray-800"
                    }`}>
                      {group.name}
                    </h3>
                    <p className="text-xs text-emerald-600 truncate">
                       {group.topic}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Users size={12} className="text-emerald-500" />
                      <span className="text-xs text-emerald-600">{group.members} members</span>
                    </div>
                  </div>
                </button>
               );
             })}
          </div>
        </div>

        {/* Main Chat Area */}
        <div 
          className="flex-1 flex flex-col h-full bg-white/80 backdrop-blur-xl rounded-3xl border border-emerald-100/50 shadow-xl overflow-hidden min-w-0"
        >
          {selectedGroup ? (
            <>
              {/* Chat Header */}
              <div className={`bg-gradient-to-r from-emerald-500 to-green-600 p-4 items-center justify-between shrink-0 shadow-md ${mobileView === 'chat' ? 'flex' : 'hidden md:flex'}`}>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setMobileView("list")}
                    className="md:hidden p-2 -ml-2 text-white hover:bg-white/20 rounded-xl transition"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl shadow-sm">
                    {selectedGroup.icon}
                  </div>
                  
                  <div>
                    <h2 className="font-bold text-white text-base leading-tight">
                      {selectedGroup.name}
                    </h2>
                    <p className="text-xs text-white/90 truncate max-w-[200px] md:max-w-none">
                      {selectedGroup.members} members • {selectedGroup.topic}
                    </p>
                  </div>
                </div>
                
                <div className="relative">
                   <button 
                      onClick={() => setIsMenuOpen(!isMenuOpen)}
                      className="p-2 hover:bg-white/20 rounded-xl text-white transition backdrop-blur-sm"
                   >
                     <MoreVertical size={20} />
                   </button>

                   <AnimatePresence>
                       {isMenuOpen && (
                           <motion.div 
                               initial={{ opacity: 0, scale: 0.9, y: 10 }}
                               animate={{ opacity: 1, scale: 1, y: 0 }}
                               exit={{ opacity: 0, scale: 0.9, y: 10 }}
                               className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden z-50 origin-top-right"
                           >
                               <button onClick={() => { setShowInfoModal(true); setIsMenuOpen(false); }} className="w-full text-left px-4 py-3 hover:bg-emerald-50 text-sm text-gray-700 flex items-center gap-2 transition">
                                   <MoreVertical size={16} /> Community Info
                               </button>
                               <button onClick={() => { setShowMembersModal(true); setIsMenuOpen(false); }} className="w-full text-left px-4 py-3 hover:bg-emerald-50 text-sm text-gray-700 flex items-center gap-2 transition">
                                   <Users size={16} /> Members
                               </button>
                               <div className="h-px bg-emerald-100 my-1"/>
                               <button onClick={() => { setSelectedGroup(null); setIsMenuOpen(false); setMobileView("list"); }} className="w-full text-left px-4 py-3 hover:bg-emerald-50 text-sm text-gray-700 flex items-center gap-2 transition">
                                   <X size={16} /> Close Chat
                               </button>
                               <button onClick={() => { toast.success("Left community"); setSelectedGroup(null); setIsMenuOpen(false); setMobileView("list"); }} className="w-full text-left px-4 py-3 hover:bg-red-50 text-sm text-red-600 flex items-center gap-2 transition">
                                   <LogOut size={16} /> Exit Community
                               </button>
                           </motion.div>
                       )}
                   </AnimatePresence>
                </div>
              </div>

              {/* Chat Messages */}
              <div className={`flex-1 overflow-y-auto p-4 md:p-6 space-y-3 bg-[#f0f2f5] ${mobileView === 'chat' ? 'block' : 'hidden md:block'}`} style={{ backgroundImage: "radial-gradient(circle, #10b981 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
                  <div className="flex justify-center my-4">
                    <span className="bg-white px-4 py-2 rounded-full text-xs text-emerald-600 shadow-sm font-semibold border border-emerald-200">
                      Today
                    </span>
                  </div>
                  
                  <div className="flex justify-center my-4">
                    <span className="bg-white border border-emerald-200 px-4 py-2 rounded-full text-xs text-emerald-700 shadow-sm text-center font-medium">
                      🔒 Messages are end-to-end encrypted
                    </span>
                  </div>

                  {(!messages[selectedGroup.id] || messages[selectedGroup.id].length === 0) && (
                     <div className="text-center text-sm text-emerald-600 my-10">
                       <MessageCircle className="w-16 h-16 mx-auto mb-4 text-emerald-300" />
                       <p className="font-semibold">No messages yet</p>
                       <p className="text-emerald-500 mt-1">Be the first to say hi! 👋</p>
                     </div>
                  )}

                  {messages[selectedGroup.id]?.map((msg) => {
                    return (
                      <div 
                        key={msg.id} 
                        className={`flex ${msg.isMe ? "justify-end" : "justify-start"} px-2`}
                      >
                         <div className={`max-w-[80%] md:max-w-[70%] rounded-2xl p-3 md:p-4 shadow-sm relative ${
                           msg.isMe 
                             ? "bg-gradient-to-br from-emerald-500 to-green-600 text-white rounded-tr-sm" 
                             : "bg-white text-gray-800 rounded-tl-sm border border-gray-200"
                         }`}>
                            {!msg.isMe && (
                              <p className="text-xs font-bold text-emerald-600 mb-1.5">{msg.sender}</p>
                            )}
                            
                            {msg.messageType === 'audio' ? (
                               <div className="flex items-center gap-2 mt-1 bg-white/20 p-2 rounded-lg">
                                  <Mic className="text-white w-4 h-4" />
                                  <span className="text-sm">Voice Message</span>
                               </div>
                            ) : (
                               <p className={`text-sm md:text-base break-words leading-relaxed ${msg.isMe ? "text-white" : "text-gray-800"}`}>{msg.content}</p>
                            )}

                            <span className={`text-[10px] md:text-xs block text-right mt-1.5 ${msg.isMe ? "text-white/80" : "text-gray-500"}`}>
                              {msg.time}
                            </span>
                         </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className={`bg-[#f0f2f5] p-3 md:p-4 items-center gap-2 md:gap-3 shrink-0 border-t border-gray-200 ${mobileView === 'chat' ? 'flex' : 'hidden md:flex'}`}>
                 <button className="p-2 md:p-2.5 text-gray-600 hover:text-emerald-600 hover:bg-white rounded-xl transition">
                   <Plus size={20} className="md:w-6 md:h-6" />
                 </button>
                 <div className="flex-1 bg-white rounded-2xl flex items-center px-3 md:px-4 py-2 md:py-3 shadow-sm border border-gray-200">
                    <input 
                      className="flex-1 outline-none text-gray-800 bg-transparent placeholder:text-gray-400 text-sm md:text-base"
                      placeholder={isRecording ? "Recording audio..." : "Type a message..."}
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      disabled={isRecording}
                    />
                    <div className="flex items-center gap-2 md:gap-3 text-gray-500">
                       <label className="cursor-pointer hover:text-emerald-600 transition">
                           <input type="file" className="hidden" onChange={handleFileUpload} />
                           <Paperclip size={18} className="md:w-5 md:h-5" />
                       </label>
                       <label className="cursor-pointer hover:text-emerald-600 transition">
                           <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                           <ImageIcon size={18} className="md:w-5 md:h-5" />
                       </label>
                    </div>
                 </div>
                 {newMessage.trim() ? (
                   <button 
                     onClick={handleSendMessage}
                     className="p-3 md:p-3.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-2xl hover:shadow-lg hover:scale-105 transition-all shadow-md"
                   >
                     <Send size={18} className="md:w-5 md:h-5" />
                   </button>
                 ) : (
                   <button 
                     onMouseDown={startRecording}
                     onMouseUp={stopRecording}
                     onTouchStart={startRecording}
                     onTouchEnd={stopRecording}
                     className={`p-3 md:p-3.5 rounded-2xl transition-all shadow-md hover:scale-105 ${
                       isRecording ? "bg-red-500 animate-pulse text-white" : "bg-gradient-to-r from-emerald-500 to-green-600 text-white hover:shadow-lg"
                     }`}
                   >
                     <Mic size={18} className="md:w-5 md:h-5" />
                   </button>
                 )}
              </div>
            </>
          ) : (
            /* Empty State */
            <div className="hidden md:flex flex-col items-center justify-center h-full text-center p-8 bg-gradient-to-br from-emerald-50 to-green-50">
               <div className="w-48 h-48 bg-gradient-to-br from-emerald-200 to-green-300 rounded-[3rem] flex items-center justify-center mb-6 shadow-xl rotate-12 hover:rotate-0 transition-transform duration-500">
                 <Sparkles className="w-24 h-24 text-emerald-600" />
               </div>
               <h2 className="text-3xl font-bold text-gray-800 mb-3">Communities</h2>
               <p className="text-emerald-600 max-w-md">
                 Select a community to start messaging or explore new ones to join the conversation.
               </p>
               <div className="mt-8 flex items-center gap-2 text-emerald-500 text-sm font-semibold">
                 <MapPin size={16} /> Messages are end-to-end encrypted
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
          {/* Community Info Modal */}
          {showInfoModal && selectedGroup && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                  <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-emerald-100"
                  >
                      <div className="h-32 bg-gradient-to-r from-emerald-500 to-green-600 relative">
                          <button onClick={() => setShowInfoModal(false)} className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition"><X size={20}/></button>
                      </div>
                      <div className="px-6 pb-6 -mt-10">
                          <div className="w-20 h-20 rounded-2xl bg-white p-1 shadow-xl border-2 border-emerald-200">
                              <div className="w-full h-full rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 overflow-hidden flex items-center justify-center font-bold text-4xl text-white">
                                  {selectedGroup.icon}
                              </div>
                          </div>
                          <h2 className="text-2xl font-bold text-gray-800 mt-3">{selectedGroup.name}</h2>
                          <p className="text-emerald-600 font-semibold">{selectedGroup.topic}</p>
                          
                          <div className="mt-4 p-4 bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl border border-emerald-100">
                              <h4 className="font-bold text-emerald-700 text-sm mb-2 uppercase tracking-wider">Description</h4>
                              <p className="text-gray-600 text-sm leading-relaxed">A platform to discuss, learn, and grow together. Connect with other members interested in {selectedGroup.topic.toLowerCase()}.</p>
                          </div>

                          <div className="mt-4 flex gap-4 text-center">
                              <div className="flex-1 p-4 border border-emerald-100 rounded-2xl bg-emerald-50">
                                  <div className="text-2xl font-bold text-emerald-700">{selectedGroup.members}</div>
                                  <div className="text-xs text-emerald-600 uppercase font-semibold mt-1">Members</div>
                              </div>
                              <div className="flex-1 p-4 border border-emerald-100 rounded-2xl bg-emerald-50">
                                  <div className="text-2xl font-bold text-emerald-700">2026</div>
                                  <div className="text-xs text-emerald-600 uppercase font-semibold mt-1">Created</div>
                              </div>
                          </div>
                      </div>
                  </motion.div>
              </div>
          )}

          {/* Members Modal */}
          {showMembersModal && selectedGroup && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                  <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl h-[60vh] flex flex-col border border-emerald-100"
                  >
                      <div className="p-5 border-b border-emerald-100 bg-gradient-to-r from-emerald-50 to-green-50 flex items-center justify-between">
                          <h3 className="font-bold text-lg text-gray-800">Community Members</h3>
                          <button onClick={() => setShowMembersModal(false)} className="text-emerald-600 hover:text-emerald-700 transition"><X size={20}/></button>
                      </div>
                      <div className="flex-1 overflow-y-auto p-4 space-y-3">
                          {[1, 2, 3, 4, 5, 6].map((i) => (
                              <div key={i} className="flex items-center gap-3 p-3 hover:bg-emerald-50 rounded-xl transition">
                                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center font-bold text-white shadow-sm">
                                      U{i}
                                  </div>
                                  <div>
                                      <div className="font-semibold text-gray-800 text-sm">User {i}</div>
                                      <div className="text-xs text-emerald-600">Member</div>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </motion.div>
              </div>
          )}
      </AnimatePresence>
    </div>
  );
}
