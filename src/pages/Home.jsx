import React from 'react';

function Home() {
  return (
    <div className="text-black text-2xl text-center">
      Zustand is a light weight, fast and scalable state management solution for react applications. It provides a simplified approach to managing 
      application state compared to other libraries like Redux with less boilerplate code. 
      key features and concepts of Zustand in React:
      Store-based state management:
      Zustand utilizes a central store to hold the application's state. This store is created using the create function provided by Zustand.
      Hooks-based API:
      Zustand leverages React Hooks for consuming and interacting with the state. You create custom hooks from your Zustand stores, which can then be used directely within your functional components,
      Minimal Boilerplate: Zustand aims to reduce the amount of code needed to set up and manage state.You define your state and actions within a single 
      create function, making it concise and easy to understand.
      Direct state updates:
      State updates in Zustand are handled directely within the store definition using a set function. This eliminates the need for reducers, actions and dispatch mechanisms found in some other state management libraries.
      Selective re-rendring:
      Zustand optimizes performance by only re-rendring components when the specific state values they are subscribed to change.
      Flexibility and
    </div>
  );
}

export default Home;
