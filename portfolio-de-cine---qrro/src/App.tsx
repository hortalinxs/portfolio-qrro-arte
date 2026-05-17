/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Filmography } from "./components/Filmography";
import { Featured } from "./components/Featured";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <>
      <div className="film-grain" />
      <Navbar />
      <main className="selection:bg-petrol selection:text-white">
        <Hero />
        <Filmography />
        <Featured />
        <Contact />
      </main>
    </>
  );
}
