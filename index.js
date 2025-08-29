const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

app.post('/bfhl', (req, res) => {
  try {
    const { data, full_name, email, roll_number, dob } = req.body;

    if (!Array.isArray(data) || !full_name || !email || !roll_number || !dob) {
      return res.status(400).json({ is_success: false, message: "Missing required fields" });
    }

    const user_id = `${full_name.toLowerCase().replace(/\s+/g, '_')}_${dob}`;

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;
    let alphaString = "";

    data.forEach(item => {
      const str = item.toString();
      if (/^\d+$/.test(str)) {
        const num = parseInt(str);
        sum += num;
        (num % 2 === 0 ? even_numbers : odd_numbers).push(str);
      } else if (/^[a-zA-Z]+$/.test(str)) {
        alphabets.push(str.toUpperCase());
        alphaString += str;
      } else {
        special_characters.push(str);
      }
    });

    const reversed = alphaString.split("").reverse();
    const concat_string = reversed.map((char, idx) =>
      idx % 2 === 0 ? char.toUpperCase() : char.toLowerCase()
    ).join("");

    res.status(200).json({
      is_success: true,
      user_id,
      email,
      roll_number,
      even_numbers,
      odd_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ is_success: false, message: "Server error" });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
