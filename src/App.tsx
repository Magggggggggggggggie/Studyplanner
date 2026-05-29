import { useState, useEffect } from "react";
import "./App.css";

import { auth, db } from "./firebase";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { collection, addDoc, getDocs } from "firebase/firestore";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [task, setTask] = useState("");

  const [deadline, setDeadline] = useState("");

  const [tasks, setTasks] = useState<
    {
      text: string;
      completed: boolean;
      deadline: string;
    }[]
  >([]);

  useEffect(() => {
    const loadTasks = async () => {
      const querySnapshot = await getDocs(collection(db, "tasks"));

      const loadedTasks: {
        text: string;
        completed: boolean;
        deadline: string;
      }[] = [];

      querySnapshot.forEach((doc) => {
        loadedTasks.push(
          doc.data() as {
            text: string;
            completed: boolean;
            deadline: string;
          }
        );
      });

      setTasks(loadedTasks);
    };

    loadTasks();
  }, []);

  const addTask = async () => {
    if (task.trim() === "") return;

    const newTask = {
      text: task,
      completed: false,
      deadline: deadline,
    };

    setTasks([...tasks, newTask]);

    await addDoc(collection(db, "tasks"), newTask);

    setTask("");
    setDeadline("");
  };

  if (!loggedIn) {
    return (
      <div className="app">
        <div className="container">
          <h1>Study Planner Login</h1>

          <div className="input-group">
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={async () => {
                try {
                  await signInWithEmailAndPassword(auth, email, password);

                  setLoggedIn(true);
                } catch (error) {
                  try {
                    await createUserWithEmailAndPassword(auth, email, password);

                    setLoggedIn(true);
                  } catch (err) {
                    alert("Authentication failed");
                  }
                }
              }}
            >
              Login / Sign Up
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <h1>Study Planner</h1>

        <div className="calendar">
          <h3>Study Calendar</h3>

          <div className="calendar-days">
            <div className="day active">Mon</div>

            <div className="day">Tue</div>

            <div className="day">Wed</div>

            <div className="day">Thu</div>

            <div className="day">Fri</div>

            <div className="day">Sat</div>

            <div className="day">Sun</div>
          </div>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter study task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />

          <button onClick={addTask}>Add</button>
        </div>

        <div className="progress-section">
          <h3>Progress</h3>

          <p>
            Completed {tasks.filter((t) => t.completed).length} of{" "}
            {tasks.length} tasks
          </p>
        </div>

        <div className="tasks">
          {tasks.map((t, index) => (
            <div className="task-card" key={index}>
              <div className="task-left">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => {
                    const updatedTasks = [...tasks];

                    updatedTasks[index].completed =
                      !updatedTasks[index].completed;

                    setTasks(updatedTasks);
                  }}
                />

                <div>
                  <div className={t.completed ? "completed" : ""}>{t.text}</div>

                  <small>Due: {t.deadline || "No date"}</small>
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() => setTasks(tasks.filter((_, i) => i !== index))}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
