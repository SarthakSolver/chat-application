// import { motion } from "framer-motion";
// import { MessageSquare } from "lucide-react";

// const AuthImagePattern = ({ title, subtitle }) => {
//   return (
//     <div className="flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black pt-28  text-gray-100">
//       {/* Floating animated bubbles */}
//       <div className="absolute inset-0">
//         {[...Array(10)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute bg-purple-500/10 rounded-full blur-sm"
//             style={{
//               width: Math.random() * 60 + 20,
//               height: Math.random() * 60 + 20,
//               top: Math.random() * 100 + "%",
//               left: Math.random() * 100 + "%",
//             }}
//             animate={{
//               y: [0, -20, 0],
//               opacity: [0.3, 0.7, 0.3],
//             }}
//             transition={{
//               duration: Math.random() * 3 + 2,
//               repeat: Infinity,
//               delay: Math.random() * 2,
//             }}
//           />
//         ))}
//       </div>

//       {/* Foreground content */}
//       <div className="relative z-10 max-w-md text-center space-y-6">
//         <div className="flex justify-center mb-4">
//           <div className="bg-gradient-to-br from-purple-600/30 to-pink-500/30 p-4 rounded-2xl backdrop-blur-md border border-white/10 shadow-lg shadow-purple-500/10">
//             <MessageSquare className="w-10 h-10 text-purple-400" />
//           </div>
//         </div>

//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-3xl font-bold leading-tight text-white"
//         >
//           {title}
//         </motion.h2>

//         <motion.p
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2, duration: 0.6 }}
//           className="text-lg text-gray-400"
//         >
//           {subtitle}
//         </motion.p>

//         {/* Subtle grid */}
//         <div className="grid grid-cols-3 gap-3 mt-8">
//           {[...Array(9)].map((_, i) => (
//             <motion.div
//               key={i}
//               className={`aspect-square rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 backdrop-blur-sm shadow-inner ${
//                 i % 2 === 0 ? "animate-pulse" : ""
//               }`}
//               whileHover={{ scale: 1.1, boxShadow: "0 0 10px rgba(168, 85, 247, 0.4)" }}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthImagePattern;


import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";

const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-screen text-gray-100 py-20">
      {/* Floating animated bubbles */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-purple-500/10 rounded-full blur-sm"
            style={{
              width: Math.random() * 60 + 20,
              height: Math.random() * 60 + 20,
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Foreground content */}
      <div className="relative z-10 max-w-md text-center space-y-6 px-4">
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-br from-purple-600/30 to-pink-500/30 p-4 rounded-2xl backdrop-blur-md border border-white/10 shadow-lg shadow-purple-500/10">
            <MessageSquare className="w-10 h-10 text-purple-400" />
          </div>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold leading-tight text-white"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg text-gray-400"
        >
          {subtitle}
        </motion.p>

        {/* Subtle grid */}
        <div className="grid grid-cols-3 gap-3 mt-8">
          {[...Array(9)].map((_, i) => (
            <motion.div
              key={i}
              className={`aspect-square rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 backdrop-blur-sm shadow-inner ${
                i % 2 === 0 ? "animate-pulse" : ""
              }`}
              whileHover={{ scale: 1.1, boxShadow: "0 0 10px rgba(168, 85, 247, 0.4)" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AuthImagePattern;
