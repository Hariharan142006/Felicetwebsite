import WorkoutScroll from '@/components/workoutscroll';

export default function WpDevPage() {
  return (
    <main className="min-h-screen bg-black">
      <WorkoutScroll />
      <WorkoutScroll sequenceDir="construction sequence 2" title="CONSTRUCTION PHASE 2" subtitle="Advanced Engineering & Assembly" />
    </main>
  );
}
