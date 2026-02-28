require('dotenv').config();

const PORT = process.env.PORT || 3000;

// Express
const express = require('express');
const cors = require('cors');

// DB
const pool = require('./db');

// App setup
const app = express();
app.use(cors());
app.use(express.json());

/*  HEALTH CHECK  */
app.get('/api/health', async (req, res) => {
  const result = await pool.query('SELECT NOW()');
  res.json({ status: 'ok', dbTime: result.rows[0].now });
});

/*  USERS LIST (DEBUG)  */
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, username, email, full_name, signup_type, created_at FROM users ORDER BY id DESC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/*  OTP REGISTER FLOW  */

const pendingOtps = {};

// STEP 1: Register → Generate OTP
app.post('/api/auth/register', (req, res) => {
  const { email, password, full_name, username } = req.body;

  if (!email || !password || !full_name || !username) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  pendingOtps[email] = {
    otp: '1234',
    email,
    password,
    full_name,
    username
  };

  console.log(`OTP for ${email}: 1234`);

  res.json({ otp_required: true });
});

// STEP 2: Verify OTP → Create User
app.post('/api/auth/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = pendingOtps[email];
    if (!record) {
      return res.status(400).json({ message: 'No pending registration' });
    }

    if (otp !== record.otp) {
      return res.status(401).json({ message: 'Invalid OTP' });
    }

    const existing = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existing.rows.length > 0) {
      delete pendingOtps[email];
      return res.json({ success: true, already_exists: true });
    }

    const result = await pool.query(
      `
      INSERT INTO users (email, password, full_name, username)
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, full_name, username
      `,
      [record.email, record.password, record.full_name, record.username]
    );

    delete pendingOtps[email];

    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/*  LOGIN  */

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Missing credentials' });
    }

    const result = await pool.query(
      `
      SELECT id, email, full_name
      FROM users
      WHERE email = $1 AND password = $2
      `,
      [email, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/*  ACCOUNT SETUP (SAVE / UPDATE)  */

app.post('/api/account-setup', async (req, res) => {
  try {
    const {
      company_logo_url,
      company_banner_url,
      company_name,
      about_company,
      organizations_type,
      industry_type,
      team_size,
      year_of_establishment,
      company_website,
      company_app_link,
      company_vision,
      headquarter_phone_no,
      social_links,
      map_location_url,
      careers_link
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO company_profile (
        company_logo_url,
        company_banner_url,
        company_name,
        about_company,
        organizations_type,
        industry_type,
        team_size,
        year_of_establishment,
        company_website,
        company_app_link,
        company_vision,
        headquarter_phone_no,
        social_links,
        map_location_url,
        careers_link
      )
      VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15
      )
      ON CONFLICT (company_name)
      DO UPDATE SET
        company_logo_url = EXCLUDED.company_logo_url,
        company_banner_url = EXCLUDED.company_banner_url,
        about_company = EXCLUDED.about_company,
        organizations_type = EXCLUDED.organizations_type,
        industry_type = EXCLUDED.industry_type,
        team_size = EXCLUDED.team_size,
        year_of_establishment = EXCLUDED.year_of_establishment,
        company_website = EXCLUDED.company_website,
        company_app_link = EXCLUDED.company_app_link,
        company_vision = EXCLUDED.company_vision,
        headquarter_phone_no = EXCLUDED.headquarter_phone_no,
        social_links = EXCLUDED.social_links,
        map_location_url = EXCLUDED.map_location_url,
        careers_link = EXCLUDED.careers_link,
        created_at = now()
      RETURNING *;
      `,
      [
        company_logo_url,
        company_banner_url,
        company_name,
        about_company,
        organizations_type,
        industry_type,
        team_size,
        year_of_establishment,
        company_website,
        company_app_link,
        company_vision,
        headquarter_phone_no,
        social_links,
        map_location_url,
        careers_link
      ]
    );

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/*  SETTINGS FETCH (DASHBOARD) */

app.get('/api/settings', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM company_profile ORDER BY created_at DESC LIMIT 1'
    );

    res.json({
      success: true,
      data: result.rows[0] || {}
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* SERVER  */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
