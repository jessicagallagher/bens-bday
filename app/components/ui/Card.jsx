'use client';
import { useState, useEffect } from 'react';
import { FaBirthdayCake, FaGift } from 'react-icons/fa';
import { GiBalloons } from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

const DynamicConfetti = dynamic(() => import('react-confetti'), { ssr: false });

export default function Card() {
  const [candlesLit, setCandlesLit] = useState(0);
  const [balloonsPoppedCount, setBalloonsPoppedCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [celebrating, setCelebrating] = useState(false);

  const totalCandles = 5;
  const totalBalloons = 5;
  const candleColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
  const balloonColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
  const confettiColors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#FFA07A',
    '#98D8C8',
    '#F7DC6F',
    '#BB8FCE',
  ];

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (candlesLit === totalCandles && balloonsPoppedCount === totalBalloons) {
      setShowConfetti(true);
    }
  }, [candlesLit, balloonsPoppedCount]);

  const lightCandle = (index) => {
    if (index === candlesLit) {
      setCandlesLit((prev) => prev + 1);
    }
  };

  const popBalloon = (index) => {
    if (index === balloonsPoppedCount) {
      setBalloonsPoppedCount((prev) => prev + 1);
    }
  };

  const celebrate = () => {
    setCelebrating(true);
    setShowConfetti(true);
    const interval = setInterval(() => {
      setCandlesLit((prev) => {
        if (prev < totalCandles) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 500);
  };

  return (
    <div>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className='w-full max-w-md'
      >
        <div className='mx-auto overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl border-2 border-gray-400 rounded rounded-md'>
          <div className='text-center m-4'>
            <h1 className='text-blue-600'>Happy Birthday!</h1>
          </div>
          <div className='space-y-6 text-center'>
            <div>
              <h4 className='mb-2'>Light the candles</h4>
              <div className='flex justify-center space-x-2'>
                {[...Array(totalCandles)].map((_, index) => (
                  <AnimatePresence key={index}>
                    {(celebrating && index <= candlesLit) ||
                    (!celebrating && index < candlesLit) ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: celebrating ? index * 0.5 : 0,
                        }}
                      >
                        <FaBirthdayCake
                          className={`w-8 h-8 transition-colors duration-300 ease-in-out cursor-pointer hover:scale-110`}
                          style={{
                            color: candleColors[index % candleColors.length],
                          }}
                          onClick={() => lightCandle(index)}
                        />
                      </motion.div>
                    ) : (
                      <FaBirthdayCake
                        className={`w-8 h-8 text-gray-300 transition-colors duration-300 ease-in-out cursor-pointer hover:scale-110`}
                        onClick={() => lightCandle(index)}
                      />
                    )}
                  </AnimatePresence>
                ))}
              </div>
              <div>
                <h4 className='my-2'>Pop the balloons</h4>
                <div className='flex justify-center space-x-2'>
                  {[...Array(totalBalloons)].map((_, index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 1 }}
                      animate={{ scale: index < balloonsPoppedCount ? 0 : 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <GiBalloons
                        className={`w-8 h-8 cursor-pointer hover:scale-110`}
                        style={{
                          color:
                            index < balloonsPoppedCount
                              ? '#D1D5DB'
                              : balloonColors[index % balloonColors.length],
                        }}
                        onClick={() => popBalloon(index)}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            <div className='flex justify-center pb-4'>
              <button
                className='bg-blue-600 text-white hover:bg-blue-800 transition-all duration-300 rounded p-1'
                onClick={celebrate}
                disabled={celebrating}
              >
                Celebrate!
                <FaGift className='mx-auto h-4 w-4' />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
      {showConfetti && (
        <DynamicConfetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          colors={confettiColors}
        />
      )}
    </div>
  );
}
