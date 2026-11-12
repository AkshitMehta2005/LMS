<<<<<<< HEAD
import mongoose from "mongoose";
import dns from "dns";

// Force Google DNS to resolve MongoDB Atlas SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB connected")
    } catch (error) {
        console.log("DB error:", error.message)
    }
}
export default connectDb
=======
import mongoose from "mongoose";
import dns from "dns";

// Fix for Windows Node.js querySrv ECONNREFUSED with MongoDB Atlas
try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {
    console.log("DNS server setting notice:", e.message);
}

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB connected")
    } catch (error) {
        console.log("DB error:", error.message)
    }
}
export default connectDb 
>>>>>>> 33fcccf (Updated LMS)
