const express = require('express');
const axios = require('axios');
const router = express.Router();

// ==================== BAGGA-SHER-MD SERVER URLs ====================
const serverUrls = {
server1: "https://nobita4-7108b868da4e.herokuapp.com",
server2: "https://nobita2-46b8b6b962c5.herokuapp.com",
server3: "https://nobita1-05c85574e252.herokuapp.com",
server4: "https://nobita5-a6dfd7b862e8.herokuapp.com",
server5: "https://nobita4-7108b868da4e.herokuapp.com",

server6: "https://husnainmd2-1e64468dcf2a.herokuapp.com",
server7: "https://bagga4-1949796832de.herokuapp.com",
server8: "https://husnainmd9-2fc5cddaad87.herokuapp.com",
server9: "https://bagga2a-031c6d645f58.herokuapp.com",
server10: "https://bagga1-a2876380bebf.herokuapp.com",

server11: "https://husnainmd1-f87ae6164526.herokuapp.com",
server12: "https://husnainmd2-33c64897f898.herokuapp.com",
server13: "https://husnainmd3-fce3d34e1e1e.herokuapp.com",
server14: "https://husnainmd4-187928dad955.herokuapp.com",
server15: "https://husnainmd5-370244ed68a9.herokuapp.com",

server16: "https://husnainmd6-f73e485d0c55.herokuapp.com",
server17: "https://husnainmd7-8f6754fba8e4.herokuapp.com",
server18: "https://husnainmd8-5cfba1c05db6.herokuapp.com",
server19: "https://husnainmd9-9ab106a70b8f.herokuapp.com",
server20: "https://husnainmd10-61df94b64250.herokuapp.com"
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
