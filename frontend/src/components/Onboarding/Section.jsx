import React, { useState } from "react";
import Task from "./Task";

// Section components which contains many tasks

const Section = ({ sublist, onTaskToggle }) => {
  const completedTasks = sublist.tasks.filter((task) => task.completed).length;
  const progress = (completedTasks / sublist.tasks.length) * 100;

  return (
    <section className="checklist">
      <div className="flex">
        <span
          className="dot_accounts"
          style={{ backgroundColor: sublist.style }}
        ></span>
        <h2 className="checklist__title">{sublist.name}</h2>
      </div>
      <span className="checklist__title-border"></span>
      <span
        className="checklist__percentage-border"
        style={{ width: `${progress}%` }}
      ></span>
      <ul className="checklist-container">
        {sublist.tasks.map((task) => (
          <Task
            key={`${sublist.id}${task.id}`}
            sublist={sublist}
            task={task}
            onToggle={onTaskToggle}
          />
        ))}
      </ul>
    </section>
  );
};

export default Section;
