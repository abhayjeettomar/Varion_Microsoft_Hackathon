import asyncio
import httpx
import random
from app.schemas.traffic import TrafficFeatureInput

class SimulatorService:
    def __init__(self):
        self.running = False
        self.task = None

    async def _simulate_loop(self):
        async with httpx.AsyncClient() as client:
            while self.running:
                payload = TrafficFeatureInput(
                    source_ip=f"192.168.1.{random.randint(1, 255)}",
                    dest_ip=f"10.0.0.{random.randint(1, 255)}",
                    protocol_type=random.choice(["tcp", "udp", "icmp"]),
                    src_bytes=random.randint(0, 5000),
                    dst_bytes=random.randint(0, 5000),
                    raw_features={"is_guest_login": random.choice([0, 1])}
                ).model_dump()
                
                try:
                    await client.post("http://localhost:8000/api/v1/predict/single", json=payload)
                except Exception as e:
                    print(f"Simulator failed: {e}")
                
                await asyncio.sleep(1)

    def start(self):
        if not self.running:
            self.running = True
            self.task = asyncio.create_task(self._simulate_loop())
            return {"status": "Simulator started"}
        return {"status": "Simulator already running"}

    def stop(self):
        self.running = False
        if self.task:
            self.task.cancel()
        return {"status": "Simulator stopped"}

simulator_service = SimulatorService()
