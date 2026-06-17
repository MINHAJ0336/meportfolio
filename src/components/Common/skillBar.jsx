// import React from 'react';

const SkillBar = ({ name, level }) => {
  return (
    <div className="mb-5">
      <div className="flex justify-between mb-2">
        <span className="font-medium text-slate-700">{name}</span>
        <span className="text-slate-500">{level}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000" 
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
};

export default SkillBar;