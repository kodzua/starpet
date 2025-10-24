import React, { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [state, setState] = React.useState(() => {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : initialValue;
  });

  React.useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
}

export default function App() {
  const [pets, setPets] = useLocalStorage("examplePetData", []);
  const [filter, setFilter] = useState("all");

  return (
    <>
      <OurHeader />
      <LikeArea />
      <TimeArea />
      <AddPetForm setPets={setPets} />
      <ul>
        {pets.map((pet) => (
          <Pet
            setPets={setPets}
            id={pet.id}
            name={pet.name}
            species={pet.species}
            age={pet.age}
            key={pet.id}
          />
        ))}
      </ul>
      <small> built with 💜 by ash </small>
    </>
  );
}

function Pet(props) {
  function handleDelete() {
    props.setPets((prev) => prev.filter((pet) => pet.id !== props.id));
  }

  return (
    <li>
      {props.name} is a pet, it's a {props.species}, it's {props.age} years old{" "}
      <button onClick={handleDelete}>delete</button>
    </li>
  );
}

function AddPetForm(props) {
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [age, setAge] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    props.setPets((prev) =>
      prev.concat({
        name : name.trim(),
        species : species.trim().toLowerCase(),
        age : age.trim(),
        id : Date.now(),
      })
    );
    setName("");
    setSpecies("");
    setAge("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>add new pet</legend>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="name"
        />
        <input
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          placeholder="species"
        />
        <input
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="age in years"
        />
        <button>add pet</button>
      </fieldset>
    </form>
  );
}

function LikeArea() {
  const [likeCount, setLikeCount] = useState(0);

  function increaseLikeHandler() {
    setLikeCount((prev) => prev + 1);
  }

  function decreaseLikeHandler() {
    setLikeCount((prev) => (prev > 0 ? prev - 1 : 0));
  }

  return (
    <>
      <button onClick={increaseLikeHandler}>increase likes</button>
      <button onClick={decreaseLikeHandler}>decrease likes</button>
      <h2>this page has been liked {likeCount} times.</h2>
    </>
  );
}

function OurHeader() {
  return (
    <>
    <h1 className="special">pet management app</h1>
    <h3 className="cute">starPet</h3>
    </>
  )
}

function TimeArea() {
  const [theTime, setTheTime] = useState(new Date().toLocaleString());

  useEffect(() => {
    const interval = setInterval(
      () => setTheTime(new Date().toLocaleString()),
      1000
    );
    return () => clearInterval(interval);
  }, []);

  return <p>the current time is {theTime}</p>;
}

