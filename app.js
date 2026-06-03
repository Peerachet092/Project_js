// ฟังก์ชันคำนวณพลังงานจลน์ (Kinetic Energy)
function calculateKE() {
    // 1. ดึงค่าจากช่อง Input
    let m = parseFloat(document.getElementById('massKe').value);
    let v = parseFloat(document.getElementById('velocity').value);
    let resultDiv = document.getElementById('resultKe');

    // 2. ตรวจสอบว่ากรอกข้อมูลครบและถูกต้องหรือไม่
    if (isNaN(m) || isNaN(v)) {
        resultDiv.innerHTML = "<span style='color:red;'>กรุณากรอกข้อมูลให้ครบและเป็นตัวเลข</span>";
        return;
    }

    // 3. ประมวลผลตามสมการ Ek = 1/2 * m * v^2
    let ke = 0.5 * m * Math.pow(v, 2);

    // 4. ส่งออกข้อมูล
    resultDiv.innerHTML = `พลังงานจลน์ (E<sub>k</sub>) = <strong style='color:#3498db;'>${ke.toFixed(2)}</strong> จูล (Joules)`;
}

// ฟังก์ชันคำนวณพลังงานศักย์ (Potential Energy)
function calculatePE() {
    // 1. ดึงค่าจากช่อง Input
    let m = parseFloat(document.getElementById('massPe').value);
    let h = parseFloat(document.getElementById('height').value);
    let resultDiv = document.getElementById('resultPe');
    
    // กำหนดค่าความเร่งเนื่องจากแรงโน้มถ่วงโลก (g)
    const g = 9.81; 

    // 2. ตรวจสอบข้อมูล
    if (isNaN(m) || isNaN(h)) {
        resultDiv.innerHTML = "<span style='color:red;'>กรุณากรอกข้อมูลให้ครบและเป็นตัวเลข</span>";
        return;
    }

    // 3. ประมวลผลตามสมการ Ep = mgh
    let pe = m * g * h;

    // 4. ส่งออกข้อมูล
    resultDiv.innerHTML = `พลังงานศักย์ (E<sub>p</sub>) = <strong style='color:#27ae60;'>${pe.toFixed(2)}</strong> จูล (Joules)`;
}