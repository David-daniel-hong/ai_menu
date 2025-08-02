import React from 'react';
import type { Question } from './types';

const iconClass = "h-8 w-8 text-orange-400";

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "오늘 기분은 어때?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>,
    options: ["최고야!", "그럭저럭", "조금 우울해", "피곤해"]
  },
  {
    id: 2,
    text: "몸 컨디션은 어때?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>,
    options: ["에너지 넘쳐!", "조금 피곤해", "감기 기운이 있어", "소화가 잘 안돼"]
  },
  {
    id: 3,
    text: "오늘 날씨랑 잘 어울리는 음식은?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M12 2v2"></path><path d="M4.22 4.22l1.42 1.42"></path><path d="M2 12h2"></path><path d="M19.78 4.22l-1.42 1.42"></path></svg>,
    options: ["화창한 날씨", "비 오는 날", "쌀쌀한 날씨", "더운 날씨"]
  },
  {
    id: 4,
    text: "지금 배는 얼마나 고파?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M2 12h20"></path><path d="M2 6h20"></path><path d="M2 18h20"></path></svg>,
    options: ["배고파서 쓰러질 지경!", "적당히 고파", "조금 출출해", "배 안고파"]
  },
  {
    id: 5,
    text: "어떤 맛이 제일 끌려?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>,
    options: ["매콤한 맛", "달콤한 맛", "짭짤한 맛", "담백한 맛"]
  },
  {
    id: 6,
    text: "밥 vs 면, 당신의 선택은?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><circle cx="12" cy="12" r="10"></circle><path d="M12 18V6"></path><path d="M12 12L8 8"></path><path d="M12 12l4 4"></path><path d="M12 12l-4 4"></path><path d="M12 12l4-4"></path></svg>,
    options: ["든든한 밥", "호로록 면", "빵이나 샌드위치", "상관없어"]
  },
  {
    id: 7,
    text: "따뜻한 국물 요리가 생각나?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M12 5c-4.97 0-9 2.03-9 4.5S7.03 14 12 14s9-2.03 9-4.5S16.97 5 12 5z"></path><path d="M12 14v7"></path><path d="M4 14h16"></path></svg>,
    options: ["응, 뜨끈한 국물이 최고!", "아니, 국물 없는게 좋아", "차가운 국물도 괜찮아", "상관없어"]
  },
  {
    id: 8,
    text: "공부하느라 힘들었지? 스트레스 풀리는 음식이 땡겨?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>,
    options: ["응, 완전!", "아니, 건강한 음식이 좋아", "그냥 맛있는 거!", "입맛이 별로 없어"]
  },
  {
    id: 9,
    text: "최근에 야채나 과일은 좀 먹었어?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M12 2a4 4 0 0 0-4 4v1h8V6a4 4 0 0 0-4-4z"></path><path d="M18 22H6a2 2 0 0 1-2-2V8h16v12a2 2 0 0 1-2 2z"></path><path d="M12 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path></svg>,
    options: ["응, 잘 챙겨먹었어", "별로 못 먹은 것 같아", "고기만 먹었어", "상관없어"]
  },
  {
    id: 10,
    text: "누구랑 같이 먹을 예정이야?",
    icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
    options: ["나 혼자!", "친구랑", "가족이랑", "아직 몰라"]
  }
];