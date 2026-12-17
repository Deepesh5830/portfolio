import React from 'react';
import ReactPlayer from 'react-player';

const IntroductionVideo = () => (
  <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.045] to-transparent p-5 sm:p-8">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
      <div><p className="section-kicker">A LITTLE MORE ABOUT ME</p><h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">A glimpse into my world</h2></div>
      <p className="text-sm text-gray-400 max-w-md">A short introduction to the person behind the projects.</p>
    </div>
    <div className="overflow-hidden rounded-2xl border border-white/10 aspect-video bg-black">
      <ReactPlayer url="https://www.youtube.com/watch?v=o8cbvazyFoQ" controls width="100%" height="100%" />
    </div>
  </section>
);

export default IntroductionVideo;
