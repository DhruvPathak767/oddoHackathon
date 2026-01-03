const Attendance = require('../model/Attendance');
const db = require('../config/db');

exports.getAllAttendance = async (req, res) => {
  try {
    // Attendance.findAll already supports filtering
    const filters = {
      date: req.query.date,
      employeeId: req.query.employeeId,
      status: req.query.status
    };
    const data = await Attendance.findAll(filters);
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateAttendance = async (req, res) => {
  try {
    const { attendanceId } = req.params;
    const { status, remarks } = req.body; // Overriding existing logic
    const adminId = req.user.id;

    const sql = `
            UPDATE attendance 
            SET status = ?, modification_reason = ?, modified_by = ?, modified_at = NOW()
            WHERE id = ?
        `;
    const [result] = await db.execute(sql, [status, remarks, adminId, attendanceId]);

    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Record not found' });

    res.json({ success: true, message: 'Attendance updated' });
  } catch (error) {
    console.error('Admin Update Attendance Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
