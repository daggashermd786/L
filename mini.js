
const express = require('express');
const axios = require('axios');
const router = express.Router();

// ==================== BAGGA-SHER-MD SERVER URLs ====================

const serverUrls = {
  server1: "https://hshsgsysysgs-d9c3a39c4f4d.herokuapp.com",
  server2: "https://hiuyhjo-ef6258331355.herokuapp.com",
  server3: "https://hsusgsysgsg-3e3ea68cb55f.herokuapp.com",
  server4: "https://hfchhfgy-101639329967.herokuapp.com",
  server5: "https://hytguyfyy-8d1ae4e7a77b.herokuapp.com",

  server6: "https://huffhyfg-f5a5fe148c42.herokuapp.com",
  server7: "https://hiugguyf-461a28b8caad.herokuapp.com",
  server8: "https://hytgutfytg-c983e9118566.herokuapp.com",
  server9: "https://jhggytfgy-4a1a07d64319.herokuapp.com",
 server10: "https://hjagsysysgsy-79f36976c6a7.herokuapp.com",
 server11: "https://husnainx1-b76ec4c1b165.herokuapp.com",
 
  server12: "https://baggasharnd1-1788f16f7a7c.herokuapp.com",
  server13: "https://jfchdf-3f47e1e24f47.herokuapp.com",
  server14: "https://kyvjuyfyu-71d2ef0ab3ea.herokuapp.com"
};

// ==================== GET SERVER LIST ====================
router.get('/servers', (req, res) => {
    const servers = Object.keys(serverUrls).map(key => ({
        id: key,
        name: `Server ${key.replace('server', '')}`,
        url: serverUrls[key]
    }));

    res.json({ servers });
});

// ==================== GET SERVER STATUS ====================
router.get('/status/:serverId', async (req, res) => {
    try {
        const { serverId } = req.params;
        const serverUrl = serverUrls[serverId];

        if (!serverUrl) {
            return res.status(404).json({
                error: 'Server not found'
            });
        }

        const response = await axios.get(`${serverUrl}/active`, {
            timeout: 5000
        });

        return res.json({
            count: response.data.count || 0,
            limit: response.data.limit || 50
        });

    } catch (error) {
        return res.json({
            count: 0,
            limit: 50,
            error: 'Failed to fetch status'
        });
    }
});

// ==================== GENERATE PAIR CODE ====================
router.get('/code', async (req, res) => {
    try {
        const { server, number } = req.query;

        if (!server || !number) {
            return res.status(400).json({
                error: 'Server and number are required'
            });
        }

        const serverUrl = serverUrls[server];

        if (!serverUrl) {
            return res.status(404).json({
                error: 'Server not found'
            });
        }

        const phoneNumber = String(number).replace(/[^\d]/g, '');

        if (phoneNumber.length < 10 || phoneNumber.length > 15) {
            return res.status(400).json({
                error: 'Invalid phone number format'
            });
        }

        const response = await axios.get(
            `${serverUrl}/code`,
            {
                params: {
                    number: phoneNumber
                },
                timeout: 15000,
                headers: {
                    'User-Agent': 'Mozilla/5.0',
                    'Accept': 'application/json'
                }
            }
        );

        if (response.data && response.data.code) {
            return res.json({
                code: response.data.code
            });
        }

        return res.json({
            error: 'No code received'
        });

    } catch (error) {
        console.log(
            error.response?.data || error.message
        );

        return res.status(500).json({
            error: error.response?.data || 'Failed to generate code'
        });
    }
});

// ==================== RANDOM SERVER ====================
router.get('/random', (req, res) => {
    const servers = Object.keys(serverUrls);

    const randomServer =
        servers[Math.floor(Math.random() * servers.length)];

    res.json({
        server: randomServer,
        url: serverUrls[randomServer]
    });
});

module.exports = router;
      
