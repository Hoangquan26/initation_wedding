const PAGE = {
  width: 390,
  height: 8032,
};

// Dien link anh cua ban vao day. De rong se hien placeholder de ban canh chinh tiep.
const imageSources = {
  heroLeft: '',
  heroCenter: '',
  heroRight: '',
  oliveLeft: '',
  oliveRight: '',
  mapCard: '',
  storyLeft: '',
  storyRight: '',
  welcomeFull: '',
  loveVertical: '',
  weddingCircle: '',
  standingPortrait: '',
  venueWide: '',
  sweetConfetti: '',
  giftNhaTrai: '',
  giftNhaGai: '',
};

const slots = [
  {
    id: 'heroLeft',
    label: 'Hero Left',
    left: 17.381,
    top: 224.685,
    width: 115.139,
    height: 344.247,
  },
  {
    id: 'heroCenter',
    label: 'Hero Center',
    left: 137.489,
    top: 258.636,
    width: 115.135,
    height: 351.65,
    zIndex: 3,
  },
  {
    id: 'heroRight',
    label: 'Hero Right',
    left: 258.412,
    top: 224.685,
    width: 115.139,
    height: 344.247,
  },
  {
    id: 'oliveLeft',
    label: 'Olive Left',
    left: 49,
    top: 1078,
    width: 150,
    height: 116,
    rotate: -8,
    frame: 7,
    shadow: true,
    zIndex: 4,
  },
  {
    id: 'oliveRight',
    label: 'Olive Right',
    left: 197,
    top: 1056,
    width: 138,
    height: 100,
    rotate: 8,
    frame: 7,
    shadow: true,
    zIndex: 5,
  },
  {
    id: 'mapCard',
    label: 'Map',
    left: 182.918,
    top: 1867.939,
    width: 151.765,
    height: 112.582,
    frame: 4,
    shadow: true,
  },
  {
    id: 'storyLeft',
    label: 'Story Left',
    left: 14.504,
    top: 2598.301,
    width: 179.233,
    height: 263.244,
  },
  {
    id: 'storyRight',
    label: 'Story Right',
    left: 200.77,
    top: 2598.301,
    width: 179.233,
    height: 263.244,
  },
  {
    id: 'welcomeFull',
    label: 'Welcome Portrait',
    left: 0,
    top: 3422.984,
    width: 390,
    height: 573.24,
  },
  {
    id: 'loveVertical',
    label: 'Love Vertical',
    left: 109.878,
    top: 4222.816,
    width: 251.74,
    height: 377.61,
  },
  {
    id: 'weddingCircle',
    label: 'Wedding Circle',
    left: 139.99,
    top: 4913.333,
    width: 213.406,
    height: 213.406,
    radius: '50%',
  },
  {
    id: 'standingPortrait',
    label: 'Standing Portrait',
    left: 83.374,
    top: 5387.73,
    width: 264.462,
    height: 401.682,
  },
  {
    id: 'venueWide',
    label: 'Venue',
    left: 48,
    top: 6498,
    width: 222,
    height: 302,
    frame: 6,
    shadow: true,
  },
  {
    id: 'sweetConfetti',
    label: 'Sweet Wedding',
    left: 23.339,
    top: 6668.377,
    width: 251.74,
    height: 377.611,
  },
  {
    id: 'giftNhaTrai',
    label: 'Gift Nha Trai',
    left: 85.119,
    top: 7643.197,
    width: 83.933,
    height: 87.652,
    frame: 11,
    frameColor: '#f2df93',
  },
  {
    id: 'giftNhaGai',
    label: 'Gift Nha Gai',
    left: 221.825,
    top: 7764.709,
    width: 83.933,
    height: 87.652,
    frame: 11,
    frameColor: '#f2df93',
  },
];

const overlays = [
  {
    id: 'storyDivider',
    left: 194.4,
    top: 2598.301,
    width: 6.2,
    height: 263.244,
    background: '#ffffff',
    zIndex: 6,
  },
  {
    id: 'sweetDivider',
    left: 148.55,
    top: 6668.377,
    width: 5.5,
    height: 377.611,
    background: '#ffffff',
    zIndex: 6,
  },
];

function toPercent(value, total) {
  return `${(value / total) * 100}%`;
}

function slotStyle(slot) {
  return {
    left: toPercent(slot.left, PAGE.width),
    top: toPercent(slot.top, PAGE.height),
    width: toPercent(slot.width, PAGE.width),
    height: toPercent(slot.height, PAGE.height),
    zIndex: slot.zIndex ?? 2,
    borderRadius: slot.radius ?? '0',
    transform: slot.rotate ? `rotate(${slot.rotate}deg)` : undefined,
    transformOrigin: 'center center',
    padding: slot.frame ? toPercent(slot.frame, PAGE.width) : 0,
    background: slot.frame ? slot.frameColor ?? '#ffffff' : 'transparent',
    boxShadow: slot.shadow ? '0 10px 24px rgba(41, 39, 28, 0.16)' : 'none',
  };
}

function mediaStyle(slot) {
  return {
    borderRadius: slot.radius ?? '0',
  };
}

function Placeholder({ label }) {
  return (
    <div className="slot-placeholder">
      <span>{label}</span>
    </div>
  );
}

export default function NhaTraiPoster() {
  return (
    <main className="poster-stage">
      <section className="poster-shell" aria-label="Wedding invitation poster">
        {slots.map((slot) => {
          const src = imageSources[slot.id];

          return (
            <div key={slot.id} className="slot-box" style={slotStyle(slot)}>
              <div className="slot-media" style={mediaStyle(slot)}>
                {src ? (
                  <img
                    src={src}
                    alt={slot.label}
                    className="slot-image"
                    draggable="false"
                  />
                ) : (
                  <Placeholder label={slot.label} />
                )}
              </div>
            </div>
          );
        })}

        {overlays.map((overlay) => (
          <div
            key={overlay.id}
            className="poster-overlay"
            style={{
              left: toPercent(overlay.left, PAGE.width),
              top: toPercent(overlay.top, PAGE.height),
              width: toPercent(overlay.width, PAGE.width),
              height: toPercent(overlay.height, PAGE.height),
              background: overlay.background,
              zIndex: overlay.zIndex,
            }}
          />
        ))}
      </section>
    </main>
  );
}
