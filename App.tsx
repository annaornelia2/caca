import React from 'react';

const App: React.FC = () => {


  const iframeSrc = `https://partagephoto.pythonanywhere.com/tips`;





  return (


    <main className="w-screen h-screen overflow-hidden">


      <iframe


        src={iframeSrc}

        className="w-full h-full border-0"


        allowFullScreen


      ></iframe>


    </main>


  );


};





export default App;
