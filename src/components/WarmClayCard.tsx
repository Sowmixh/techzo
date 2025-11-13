import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface WarmClayCardProps {
  title: string;
  desc: string;
  icon?: LucideIcon;
  onClick?: () => void;
  actionText?: string;
  delay?: number;
}

export const WarmClayCard: React.FC<WarmClayCardProps> = ({ 
  title, 
  desc, 
  icon: Icon, 
  onClick, 
  actionText = "Learn more",
  delay = 0 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ 
      y: -12, 
      scale: 1.05,
      rotate: 2
    }}
    animate={{
      y: [0, -15, 0],
      rotate: [0, 2, -2, 0]
    }}
    transition={{
      y: { duration: 3, repeat: Infinity, delay },
      rotate: { duration: 4, repeat: Infinity, delay },
      hover: { duration: 0.3 }
    }}
    className="bg-white/90 backdrop-blur-sm text-foreground rounded-2xl p-6 shadow-2xl border-2 border-[#FFB6C1]/40 transition-all cursor-pointer relative overflow-hidden group"
    onClick={onClick}
  >
    {/* Animated gradient overlay */}
    <motion.div 
      className="absolute inset-0 bg-gradient-to-br from-[#4169E1]/10 via-[#FFB6C1]/10 to-[#F5DEB3]/10 opacity-0 group-hover:opacity-100 transition-opacity"
      animate={{
        backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
    />
    
    <div className="relative z-10">
      {Icon && (
        <motion.div
          whileHover={{ scale: 1.2, rotate: 15 }}
          animate={{ 
            rotate: [0, 8, -8, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            rotate: { duration: 4, repeat: Infinity },
            scale: { duration: 3, repeat: Infinity },
            hover: { type: "spring", stiffness: 400 }
          }}
          className="w-16 h-16 bg-gradient-to-br from-[#4169E1] via-[#FFB6C1] to-[#F5DEB3] rounded-xl flex items-center justify-center mb-4 shadow-xl"
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>
      )}
      <motion.h3 
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        className="text-transparent bg-gradient-to-r from-[#4169E1] via-[#FFB6C1] to-[#4169E1] bg-clip-text mb-2 font-bold bg-[length:200%_auto]"
      >
        {title}
      </motion.h3>
      <p className="text-muted-foreground">{desc}</p>
      {onClick && (
        <motion.button
          whileHover={{ scale: 1.08, x: 6 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              '0px 5px 15px rgba(65, 105, 225, 0.3)',
              '0px 10px 25px rgba(255, 182, 193, 0.4)',
              '0px 5px 15px rgba(65, 105, 225, 0.3)',
            ]
          }}
          transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
          className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4169E1] to-[#FFB6C1] text-white transition-all shadow-lg font-medium"
        >
          {actionText}
        </motion.button>
      )}
    </div>
  </motion.div>
);

interface FeatureCardProps {
  title: string;
  desc: string;
  details?: string;
  benefits?: string[];
  icon: LucideIcon;
  onClick?: () => void;
  delay?: number;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  desc,
  details,
  benefits,
  icon: Icon,
  onClick,
  delay = 0
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ 
      y: -15, 
      scale: 1.05,
      rotate: 3
    }}
    animate={{
      y: [0, -15, 0],
      rotate: [0, 2, -2, 0]
    }}
    transition={{
      y: { duration: 3, repeat: Infinity, delay },
      rotate: { duration: 4, repeat: Infinity, delay },
      hover: { duration: 0.2 }
    }}
    className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-[#FFB6C1]/40 cursor-pointer transition-all group relative overflow-hidden"
    onClick={onClick}
  >
    {/* Animated gradient overlay */}
    <motion.div 
      className="absolute inset-0 bg-gradient-to-br from-[#4169E1]/10 via-[#FFB6C1]/10 to-transparent"
      animate={{
        opacity: [0.3, 0.7, 0.3],
        backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
    
    <div className="relative z-10">
      <motion.div
        whileHover={{ scale: 1.25, rotate: 360 }}
        animate={{ 
          rotate: [0, 15, -15, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 5, repeat: Infinity },
          scale: { duration: 3, repeat: Infinity },
          hover: { type: "spring", stiffness: 200, damping: 15 }
        }}
        className="w-18 h-18 bg-gradient-to-br from-[#4169E1] via-[#FFB6C1] to-[#F5DEB3] rounded-2xl flex items-center justify-center mb-6 shadow-2xl"
      >
        <Icon className="w-9 h-9 text-white" />
      </motion.div>
      
      <motion.h3 
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        className="text-transparent bg-gradient-to-r from-[#4169E1] via-[#FFB6C1] to-[#4169E1] bg-clip-text mb-2 font-bold bg-[length:200%_auto]"
      >
        {title}
      </motion.h3>
      <p className="text-muted-foreground mb-4">{desc}</p>
      
      {details && (
        <p className="text-foreground mb-4 opacity-90">{details}</p>
      )}
      
      {benefits && benefits.length > 0 && (
        <ul className="space-y-2">
          {benefits.map((benefit, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ 
                opacity: 1, 
                x: 0,
                y: [0, -3, 0]
              }}
              transition={{ 
                opacity: { delay: delay + 0.1 * idx },
                x: { delay: delay + 0.1 * idx },
                y: { duration: 2, repeat: Infinity, delay: idx * 0.2 }
              }}
              className="flex items-start gap-2 text-muted-foreground"
            >
              <motion.span 
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                className="text-[#FFB6C1] mt-1 font-bold"
              >
                •
              </motion.span>
              <span>{benefit}</span>
            </motion.li>
          ))}
        </ul>
      )}
      
      <motion.div
        className="mt-6 text-[#4169E1] flex items-center gap-2 group-hover:gap-5 transition-all font-bold"
        whileHover={{ x: 6 }}
      >
        <span>Explore</span>
        <motion.span
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.span>
      </motion.div>
    </div>
  </motion.div>
);
