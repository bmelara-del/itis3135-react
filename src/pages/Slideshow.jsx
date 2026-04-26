import { useEffect, useRef, useState } from 'react';
import Layout from '../components/Layout';
import '../styles/slideshow.css';

const API_URL = 'https://api.thecatapi.com/v1/images/search?limit=10';
const SLIDE_DELAY = 5000;

export default function Slideshow() {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    async function loadImages() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('The image API did not respond correctly.');
        }

        const data = await response.json();
        setImages(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadImages();
  }, []);

  useEffect(() => {
    if (!isPlaying || images.length === 0) {
      return undefined;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((previousIndex) => {
        if (previousIndex >= images.length - 1) {
          setIsPlaying(false);
          return previousIndex;
        }

        return previousIndex + 1;
      });
    }, SLIDE_DELAY);

    return () => clearInterval(timerRef.current);
  }, [isPlaying, images.length]);

  function goToPrevious() {
    setCurrentIndex((previousIndex) => Math.max(previousIndex - 1, 0));
  }

  function goToNext() {
    setCurrentIndex((previousIndex) => Math.min(previousIndex + 1, images.length - 1));
  }

  function goToFirst() {
    setCurrentIndex(0);
  }

  function goToEnd() {
    setCurrentIndex(images.length - 1);
    setIsPlaying(false);
  }

  function playSlideshow() {
    if (currentIndex >= images.length - 1) {
      setCurrentIndex(0);
    }

    setIsPlaying(true);
  }

  function stopSlideshow() {
    setIsPlaying(false);
  }

  const currentImage = images[currentIndex];

  return (
    <Layout>
      <main className="slideshow-page">
        <h2>Cat API Slideshow</h2>
        <p>
          This slideshow loads ten images from The Cat API and lets you control the images with
          Previous, Next, Play, Stop, First, and End buttons.
        </p>

        {isLoading && <p>Loading slideshow images...</p>}

        {error && <p className="slideshow-error">Error: {error}</p>}

        {!isLoading && !error && currentImage && (
          <section className="slideshow-card" aria-label="Cat image slideshow">
            <figure>
              <img
                src={currentImage.url}
                alt={`Cat slideshow image ${currentIndex + 1}`}
                className="slideshow-image"
              />
              <figcaption>
                Image {currentIndex + 1} of {images.length}
                {isPlaying ? ' — playing' : ' — stopped'}
              </figcaption>
            </figure>

            <div className="slideshow-controls">
              <button type="button" onClick={goToFirst} disabled={currentIndex === 0}>
                First
              </button>
              <button type="button" onClick={goToPrevious} disabled={currentIndex === 0}>
                Previous
              </button>
              <button type="button" onClick={playSlideshow} disabled={isPlaying || images.length === 0}>
                Play
              </button>
              <button type="button" onClick={stopSlideshow} disabled={!isPlaying}>
                Stop
              </button>
              <button type="button" onClick={goToNext} disabled={currentIndex === images.length - 1}>
                Next
              </button>
              <button type="button" onClick={goToEnd} disabled={currentIndex === images.length - 1}>
                End
              </button>
            </div>
          </section>
        )}
      </main>
    </Layout>
  );
}
