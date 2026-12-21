const{Device}=require('../models/device');

const Redis = require('ioredis');

const redis = new Redis(process.env.REDIS_URL || 'redis://127.0.0.1:6379', {
    lazyConnect: true,
    maxRetriesPerRequest: 1
});

async function rankdevice(req,res) {
    try {
      // Load devices from MongoDB (Replace this with your MongoDB query)
      const devices = await Device.find({});

      // Update the Redis Sorted Set with device scores
      for (const device of devices) {
        await redis.zadd('device_ranking', device.points, device.SerialNumber);
      }

      // Retrieve the top N devices based on points
      const numberOfDevicesToFetch = 20;
      const result = await redis.zrevrange('device_ranking', 0, numberOfDevicesToFetch - 1, 'WITHSCORES');

      const output=[]
      for (let i = 0; i < result.length; i += 2) {
        const SerialNumber = result[i];
        const points = result[i + 1];
        console.log(`Device SerialNumber: ${SerialNumber}, Points: ${points}`);
        const data={SerialNumber, points}
        output.push(data)
      }
      res.status(200).json(output)
    } catch (error) {
      console.error('Error:', error);
      res.status(503).json({ error: 'Device ranking unavailable' });
    }
}

module.exports = { rankdevice };
