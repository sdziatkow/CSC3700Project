const express = require('express');
const router = express.Router();
const pool = require('../util/database');
const authenticateToken = require('../util/authenticateToken');
const {getCoursesWithPrereqs, replaceCompletions} = require('../util/courseData');
const {isValidCompletionSet} = require('../util/validateCourse');

//GET--------------------------------------------------------------------------------------------------------------------

// ALL completed course IDs.
router.get('/completions', authenticateToken, async (req, res) => {
    const userID = req.user.id;
    try {
        const [rows] = await pool.query(
            'SELECT course_id FROM completions WHERE user_id = ?',
            [userID]
        );
        let asArray = rows.map(row => row.course_id);
        res.status(200).json(asArray);
    }
    catch (err) {
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
});

//PUT--------------------------------------------------------------------------------------------------------------------

// UPDATE completed course IDs.
router.put('/completions', authenticateToken, async (req, res) => {
    const userID = req.user.id;
    try {
        const allCourses = await getCoursesWithPrereqs(pool);
        const {completed} = req.body;
        const isValid = isValidCompletionSet(allCourses, completed);
        if (!isValid) {
            return res.status(400).json({error: `Given completion information is invalid.`});
        }
        await replaceCompletions(pool, userID, completed);
        const [rows] = await pool.query(
            'SELECT course_id FROM completions WHERE user_id = ?',
            [userID]
        );
        let asArray = rows.map(row => row.course_id);
        res.status(200).json(asArray);
    }
    catch (err) {
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
});

module.exports = router;