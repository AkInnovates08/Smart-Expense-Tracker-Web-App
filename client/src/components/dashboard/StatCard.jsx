import { motion } from "framer-motion";

const StatCard = ({
  title,
  value,
  color
}) => {
  return (

    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`bg-${color}-500 text-white rounded-xl p-6 shadow-lg`}
    >

      <h3 className="text-lg">
        {title}
      </h3>

      <h2 className="text-3xl font-bold mt-2">
        ₹ {value}
      </h2>

    </motion.div>
  );
};

export default StatCard;