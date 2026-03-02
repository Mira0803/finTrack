import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Wallet } from "lucide-react";
import * as Motion  from "framer-motion";

export default function SplashScreen() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
        navigate("/getstarted");
        }, 3000); // 3.0 seconds
        
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <Motion.motion.div 
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1}}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            
            className="flex items-center justify-center h-screen bg-linear-to-br from-indigo-600 to-purple-600"
        >
            <div className="text-center animate-pulse">
                <div className="text-6xl mb-4">
                    <Wallet size={70} className="text-white mx-auto mb-4" />
                </div>
                <h1 className="text-md font-bold text-white">FinTrack</h1>
            </div>
        </Motion.motion.div>
    );
    }