"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Logo {
  name: string;
  id: number;
  img: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

interface LogoColumnProps {
  logos: Logo[];
  index: number;
  currentTime: number;
}

const MOBILE_QUERY = "(max-width: 639px)";

function subscribeMobile(callback: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

const distributeLogos = (allLogos: Logo[], columnCount: number): Logo[][] => {
  if (allLogos.length === 0 || columnCount <= 0) return [];
  const columns: Logo[][] = Array.from({ length: columnCount }, () => []);

  allLogos.forEach((logo, index) => {
    columns[index % columnCount].push(logo);
  });

  const maxLength = Math.max(...columns.map((col) => col.length));
  columns.forEach((col, colIndex) => {
    let offset = 0;
    while (col.length < maxLength) {
      col.push(allLogos[(colIndex + offset) % allLogos.length]);
      offset++;
    }
  });

  return columns;
};

const LogoColumn: React.FC<LogoColumnProps> = React.memo(
  ({ logos, index, currentTime }) => {
    const cycleInterval = 2200;
    const columnDelay = index * 220;
    const safeLength = Math.max(1, logos.length);
    const adjustedTime = (currentTime + columnDelay) % (cycleInterval * safeLength);
    const currentIndex = Math.floor(adjustedTime / cycleInterval);
    const activeLogo = logos[currentIndex];
    const CurrentLogo = useMemo(() => activeLogo?.img, [activeLogo]);

    if (!activeLogo || !CurrentLogo) return null;

    return (
      <motion.div
        className="relative h-20 w-full overflow-hidden sm:h-24"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: index * 0.08,
          duration: 0.45,
          ease: "easeOut",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeLogo.id}-${currentIndex}`}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ y: "12%", opacity: 0, filter: "blur(6px)" }}
            animate={{
              y: "0%",
              opacity: 1,
              filter: "blur(0px)",
              transition: {
                type: "spring",
                stiffness: 280,
                damping: 22,
                mass: 0.9,
              },
            }}
            exit={{
              y: "-18%",
              opacity: 0,
              filter: "blur(5px)",
              transition: {
                type: "tween",
                ease: "easeIn",
                duration: 0.25,
              },
            }}
          >
            <CurrentLogo className="h-full w-full max-h-[92%] max-w-[96%] object-contain" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    );
  },
);

LogoColumn.displayName = "LogoColumn";

interface LogoCarouselProps {
  columnCount?: number;
  mobileColumnCount?: number;
  logos: Logo[];
  className?: string;
}

export function LogoCarousel({
  columnCount = 3,
  mobileColumnCount = 2,
  logos,
  className,
}: LogoCarouselProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getServerSnapshot,
  );

  const activeColumns = isMobile ? mobileColumnCount : columnCount;

  const logoSets = useMemo(
    () => distributeLogos(logos, activeColumns),
    [logos, activeColumns],
  );

  const updateTime = useCallback(() => {
    setCurrentTime((prevTime) => prevTime + 100);
  }, []);

  useEffect(() => {
    const intervalId = setInterval(updateTime, 100);
    return () => clearInterval(intervalId);
  }, [updateTime]);

  return (
    <div
      className={cn(
        "grid w-full items-center gap-2 sm:gap-4",
        activeColumns === 1 && "grid-cols-1",
        activeColumns === 2 && "grid-cols-2",
        activeColumns >= 3 && "grid-cols-3",
        className,
      )}
    >
      {logoSets.map((columnLogos, index) => (
        <LogoColumn
          key={`${activeColumns}-${index}`}
          logos={columnLogos}
          index={index}
          currentTime={currentTime}
        />
      ))}
    </div>
  );
}

export { LogoColumn };
