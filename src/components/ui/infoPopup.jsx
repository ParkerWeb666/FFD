import { AnimatePresence, motion } from "motion/react";
import "./infoPopup.css";

function InfoPopup({ card, onClose }) {
  return (
    <AnimatePresence mode="sync">
      {card && (
        <motion.div
          key={card.id}
          className="popup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="popup"
            style={{ background: card.cardBg }}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="popup-title">
              <div className="frame-img" style={{ background: card.bg }}>
                <img src={card.image} alt={card.title} />
              </div>

              <motion.h3 layoutId={`title-${card.id}`}>
                {card.title}
              </motion.h3>
            </div>

            <div className="popup-description">
              <p>{card.fullDescription}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default InfoPopup;