"use client"
import {  useEffect, useState } from "react";

import { useAnimate, motion } from "framer-motion";
/* eslint-disable-next-line @typescript-eslint/no-unused-vars */
const navItems = [
  {
    label: "About",
    href: "#intro",
  },
  {
    label: "Selected Works",
    href: "#projects",
  },
  {
    label: "Testimonials",
    href: "#testimonials",
  },
  {
    label: "FAQs",
    href: "#faqs",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];


export const Header = () => { 
  const [isOpen, setIsOpen] = useState(true);
  const [topLineScope, topLineAnimate] = useAnimate();
  const [bottomLineScope, bottomLineAnimate] = useAnimate();

  useEffect(() => {
      if(isOpen) {
          topLineAnimate([
            topLineScope.current, {
              translateY: 4,
            },
          ],
          [
            topLineScope.current,
            {
              rotate: 45,
            }
          ]
        );

        bottomLineAnimate([
          bottomLineScope.current, {
            translateY: -4,
          },
        ],
        [
          bottomLineScope.current,
          {
            rotate: -45,
          }
        ]
      );
      } else {
        topLineAnimate([
          topLineScope.current, {
            translateY: 4,
          },
        ],
        [
          topLineScope.current,
          {
            rotate: 45,
          }
        ]
      );

      bottomLineAnimate([
        bottomLineScope.current, {
          translateY: -4,
        },
      ],
      [
        bottomLineScope.current,
        {
          rotate: -45,
        }
      ]
    );
      }
  }, [isOpen]);
  return (
    <div className="w-full left-0 top-0 fixed backdrop-blur-md">
      <div className="container !max-w-full">
        <div className="flex justify-between h-20">
          <div>
            <a href="/">
            <span className="text-xl font-bold uppercase">
              Baaike
            </span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div onClick={() => setIsOpen(!isOpen)}
            className="size-11 border border-stone-400 rounded-full inline-flex items-center justify-center">
              <svg 
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
                  <motion.rect
                   x="3" y="15" 
                   width="18" 
                   height="2"
                    fill="currentColor"
                    ref={topLineScope}
                    style={{
                      transformOrigin: "12px 8px"
                    }}/>
                  <motion.rect
                   x="3" y="7" width="18" 
                  height="2" 
                  fill="currentColor"
                  ref={bottomLineScope}
                  style={{
                    transformOrigin: "12px 16px"
                  }}/>
              </svg>
            </div>
            </div>

        </div>
      </div>
    </div>
  )
};