import { historicalEvents } from "../data/mockData";
import EventCard from "../components/EventCard";

function TimelinePage() {
  return (
    <main className="page timeline-page paper-panel">
      <section className="timeline-wrapper">
        <div className="section-header stitch-card">
          <span className="stitch-label">Hành trình lịch sử</span>

          <h1 className="stitch-title">Timeline Cách mạng tháng Tám 1945</h1>

          <p>
            Chọn từng mốc lịch sử để khám phá bối cảnh, nhân vật, nhiệm vụ và
            tiến trình giành độc lập của dân tộc Việt Nam.
          </p>
        </div>

        <div className="timeline-list">
          {historicalEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default TimelinePage;
