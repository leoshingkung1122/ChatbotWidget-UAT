/**
 * Device list สำหรับแต่ละสถานี
 * ดึงข้อมูลจาก mock files - ครบทุกอุปกรณ์
 */

export interface DeviceItem {
  name: string;
  thai_name: string;
  location_name: string;
}

// NKCH devices (21 อุปกรณ์)
export const NKCH_DEVICES: DeviceItem[] = [
  { name: 'sp-11', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 1' },
  { name: 'sp-12', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 1' },
  { name: 'ej-1', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'ej-2', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'sp-1', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังปรับสมดุล' },
  { name: 'sp-2', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังปรับสมดุล' },
  { name: 'ej-3', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-4', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-5', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-6', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-7', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-8', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'sp-5', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักตะกอนเวียนกลับ' },
  { name: 'sp-6', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักตะกอนเวียนกลับ' },
  { name: 'sp-7', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-8', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'ej-9', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-3', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง-1' },
  { name: 'sp-4', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง-1' },
  { name: 'sp-9', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง-2' },
  { name: 'sp-10', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง-2' },
];

// Raiking devices (34 อุปกรณ์)
export const RAIKING_DEVICES: DeviceItem[] = [
  { name: 'afp-1', thai_name: 'เครื่องสูบส่งกรดกำมะถัน', location_name: 'ชุดจ่ายกรด' },
  { name: 'afp-2', thai_name: 'เครื่องสูบส่งกรดกำมะถัน', location_name: 'ชุดจ่ายกรด' },
  { name: 'rcp-1', thai_name: 'เครื่องกวนผสมน้ำเสีย', location_name: 'ถังปรับสมดุล' },
  { name: 'rcp-2', thai_name: 'เครื่องกวนผสมน้ำเสีย', location_name: 'ถังปรับสมดุล' },
  { name: 'rcp-3', thai_name: 'เครื่องกวนผสมน้ำเสีย', location_name: 'ถัง ASBR' },
  { name: 'rcp-4', thai_name: 'เครื่องกวนผสมน้ำเสีย', location_name: 'ถัง ASBR' },
  { name: 'se-1', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถัง ASBR' },
  { name: 'se-2', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถัง ASBR' },
  { name: 'se-3', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถัง ASBR' },
  { name: 'sp-1', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 1' },
  { name: 'sp-2', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 1' },
  { name: 'sp-3', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 2' },
  { name: 'sp-4', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 2' },
  { name: 'rfp-1', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังปรับสมดุล' },
  { name: 'rfp-2', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังปรับสมดุล' },
  { name: 'esp-1', thai_name: 'เครื่องสูบส่งตะกอน', location_name: 'ถังปฏิกิริยา ASBR' },
  { name: 'esp-2', thai_name: 'เครื่องสูบส่งตะกอน', location_name: 'ถังปฏิกิริยา ASBR' },
  { name: 'efp-1', thai_name: 'เครื่องสูบน้ำเข้าเครื่องกรอง', location_name: 'ถังพักน้ำผ่านบำบัด' },
  { name: 'efp-2', thai_name: 'เครื่องสูบน้ำเข้าเครื่องกรอง', location_name: 'ถังพักน้ำผ่านบำบัด' },
  { name: 'dcp-1', thai_name: 'เครื่องสูบน้ำระบายน้ำทิ้ง', location_name: 'ถังปฏิกิริยา ASBR' },
  { name: 'dcp-2', thai_name: 'เครื่องสูบน้ำระบายน้ำทิ้ง', location_name: 'ถังปฏิกิริยา ASBR' },
  { name: 'etp-1', thai_name: 'เครื่องสูบระบายน้ำใส', location_name: 'ถังพักน้ำผ่านบำบัด' },
  { name: 'etp-2', thai_name: 'เครื่องสูบระบายน้ำใส', location_name: 'ถังพักน้ำผ่านบำบัด' },
  { name: 'cfp-1', thai_name: 'เครื่องสูบส่งคลอรีน', location_name: 'ชุดจ่ายคลอรีน' },
  { name: 'cfp-2', thai_name: 'เครื่องสูบส่งคลอรีน', location_name: 'ชุดจ่ายคลอรีน' },
  { name: 'alfp-1', thai_name: 'เครื่องสูบส่งสารส้ม', location_name: 'ชุดจ่ายสารส้ม' },
  { name: 'alfp-2', thai_name: 'เครื่องสูบส่งสารส้ม', location_name: 'ชุดจ่ายสารส้ม' },
  { name: 'pfp-1', thai_name: 'เครื่องสูบส่งโพลิเมอร์', location_name: 'ชุดจ่ายโพลิเมอร์' },
  { name: 'pfp-2', thai_name: 'เครื่องสูบส่งโพลิเมอร์', location_name: 'ชุดจ่ายโพลิเมอร์' },
  { name: 'cdp-1', thai_name: 'เครื่องสูบส่งน้ำสะอาด', location_name: 'ถังพักน้ำสะอาด' },
  { name: 'cdp-2', thai_name: 'เครื่องสูบส่งน้ำสะอาด', location_name: 'ถังพักน้ำสะอาด' },
  { name: 'mx-1', thai_name: 'เครื่องกวนผสมคลอรีน', location_name: 'ชุดจ่ายคลอรีน' },
  { name: 'mx-2', thai_name: 'เครื่องกวนผสมสารส้ม', location_name: 'ชุดจ่ายสารส้ม' },
  { name: 'mx-3', thai_name: 'เครื่องกวนผสมโพลิเมอร์', location_name: 'ชุดจ่ายโพลิเมอร์' },
];

// Bangpla devices (21 อุปกรณ์)
export const BANGPLA_DEVICES: DeviceItem[] = [
  { name: 'sp-11', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 1' },
  { name: 'sp-12', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 1' },
  { name: 'sp-13', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 2' },
  { name: 'sp-14', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังรับน้ำเสีย 2' },
  { name: 'ej-1', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'ej-2', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'sp-1', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังปรับสมดุล' },
  { name: 'sp-2', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'ถังปรับสมดุล' },
  { name: 'ej-3', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-4', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-5', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-6', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'sp-3', thai_name: 'เครื่องสูบตะกอน', location_name: 'ถังพักเวียนตะกอนกลับ-1' },
  { name: 'sp-4', thai_name: 'เครื่องสูบตะกอน', location_name: 'ถังพักเวียนตะกอนกลับ-1' },
  { name: 'sp-5', thai_name: 'เครื่องสูบตะกอน', location_name: 'ถังพักเวียนตะกอนกลับ-2' },
  { name: 'sp-6', thai_name: 'เครื่องสูบตะกอน', location_name: 'ถังพักเวียนตะกอนกลับ-2' },
  { name: 'ej-7', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-7', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-8', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-9', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'sp-10', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
];

// Banbueng devices (44 อุปกรณ์)
export const BANBUENG_DEVICES: DeviceItem[] = [
  { name: 'sp-14', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'สถานีสูบน้ำเสีย 1 (PS1)' },
  { name: 'sp-15', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'สถานีสูบน้ำเสีย 1 (PS1)' },
  { name: 'sp-16', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'สถานีสูบน้ำเสีย 1 (PS1)' },
  { name: 'sp-17', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำเสีย 2 (PS2)' },
  { name: 'sp-18', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำเสีย 2 (PS2)' },
  { name: 'sp-19', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำเสีย 2 (PS2)' },
  { name: 'ej-1', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'ej-2', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'sm-1', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'sm-2', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'sp-1', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังปรับสมดุล' },
  { name: 'sp-2', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังปรับสมดุล' },
  { name: 'ej-3', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-4', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-5', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-6', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-7', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-8', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-9', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-10', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-11', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-12', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-13', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-14', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'sp-3', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอน 1' },
  { name: 'sp-4', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอน 2' },
  { name: 'sp-5', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอน 3' },
  { name: 'sp-6', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-7', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'ej-15', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-8', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'sp-9', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'sp-10', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'sp-11', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'cpf-1', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'cpf-2', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'cpf-3', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'cpf-4', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'mx-1', thai_name: 'เครื่องกวนสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'alfp-1', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บสารส้ม' },
  { name: 'alfp-2', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บสารส้ม' },
  { name: 'mx-2', thai_name: 'เครื่องกวนสารเคมี', location_name: 'ถังเก็บสารส้ม' },
  { name: 'sp-12', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บน้ำสะอาด' },
  { name: 'sp-13', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บน้ำสะอาด' },
];

// Phrae devices (49 อุปกรณ์)
export const PHRAE_DEVICES: DeviceItem[] = [
  { name: 'sp-14', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'สถานีสูบน้ำเสียที่ 1 (PS1)' },
  { name: 'sp-15', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'สถานีสูบน้ำเสียที่ 1 (PS1)' },
  { name: 'sp-16', thai_name: 'เครื่องสูบน้ำเสีย', location_name: 'สถานีสูบน้ำเสียที่ 1 (PS1)' },
  { name: 'sp-17', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 2 (PS2)' },
  { name: 'sp-18', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 2 (PS2)' },
  { name: 'sp-19', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 2 (PS2)' },
  { name: 'sp-20', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 3 (PS3)' },
  { name: 'sp-21', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 3 (PS3)' },
  { name: 'sp-22', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 3 (PS3)' },
  { name: 'sp-23', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 4 (PS4)' },
  { name: 'sp-24', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 4 (PS4)' },
  { name: 'sp-25', thai_name: 'เครื่องสูบน้ำ', location_name: 'สถานีสูบน้ำที่ 4 (PS4)' },
  { name: 'ej-1', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'ej-2', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'sm-1', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'sm-2', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังปรับสมดุล' },
  { name: 'sp-1', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังปรับสมดุล' },
  { name: 'sp-2', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังปรับสมดุล' },
  { name: 'ej-3', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-4', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-5', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-6', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-7', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-8', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-9', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-10', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-11', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-12', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-13', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'ej-14', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเติมอากาศ' },
  { name: 'sp-3', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอน 1' },
  { name: 'sp-4', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอน 2' },
  { name: 'sp-5', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอน 3' },
  { name: 'sp-6', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-7', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'ej-15', thai_name: 'เครื่องเติมอากาศ', location_name: 'ถังเก็บตะกอนส่วนเกิน' },
  { name: 'sp-8', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'sp-9', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'sp-10', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'sp-11', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังพักน้ำทิ้ง' },
  { name: 'cfp-1', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'cfp-2', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'cfp-3', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'cfp-4', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'mx-1', thai_name: 'เครื่องกวนสารเคมี', location_name: 'ถังเก็บคลอรีน' },
  { name: 'alfp-1', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บสารส้ม' },
  { name: 'alfp-2', thai_name: 'เครื่องสูบสารเคมี', location_name: 'ถังเก็บสารส้ม' },
  { name: 'mx-2', thai_name: 'เครื่องกวนสารเคมี', location_name: 'ถังเก็บสารส้ม' },
  { name: 'sp-12', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บน้ำสะอาด' },
  { name: 'sp-13', thai_name: 'เครื่องสูบน้ำ', location_name: 'ถังเก็บน้ำสะอาด' },
];

// Mapping org_name to device list
export const STATION_DEVICES: Record<string, DeviceItem[]> = {
  'nkch': NKCH_DEVICES,
  'raiking': RAIKING_DEVICES,
  'bangpla': BANGPLA_DEVICES,
  'banbueng': BANBUENG_DEVICES,
  'phrae': PHRAE_DEVICES,
};

/**
 * Get devices for a specific station
 */
export const getDevicesForStation = (orgName: string): DeviceItem[] => {
  const normalizedName = orgName.toLowerCase().trim();
  return STATION_DEVICES[normalizedName] || [];
};

/**
 * Get device by name for a specific station
 */
export const getDeviceByName = (orgName: string, deviceName: string): DeviceItem | undefined => {
  const devices = getDevicesForStation(orgName);
  return devices.find(d => d.name.toLowerCase() === deviceName.toLowerCase());
};
