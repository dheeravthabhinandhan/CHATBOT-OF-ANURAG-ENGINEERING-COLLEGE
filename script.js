// A simple chatbot that responds with some predefined answers
function chatbot(input) {
  let output = "";
  input = input.toLowerCase();
  if (input.includes("hello") || input.includes("hi")) {
    output = "Hello, nice to meet you!";
  } else if(input.includes("departments")){
    output ="1.IT, 2.CSE, 3.AI&ML, 4.CIVIL, 5.EEE, 6.ECE, 7.MECH, 8.MBA"
  } else if (input.includes("r22 1st year 2nd sem results 2024") ||
           input.includes("r22 i btech ii sem results 2024") ||
           input.includes("r22 i results 2024")) {
  output = `R22 I B.Tech II Sem Regular Results (June 2024): 
  <a href="https://anurag.ac.in/wp-content/uploads/2024/10/R22_I_BTECH_II_SEM_MARKS_REG_RESULTS_JUNE_2024.pdf" target="_blank">
  Click here to view Results
  </a>`;
  } else if (
  input.includes("r22 1st year 1st sem results2025") ||
  input.includes("r22 i btech i sem results 2025") ||
  input.includes("r22 1 1 results 2025") ||
  input.includes("r22 1st sem results 2025")) {
  output = `✅ R22 I B.Tech I Sem Regular Results (Jan 2025):<br>
  <a href="https://anurag.ac.in/wp-content/uploads/2025/04/R22_2024_I_BTECH_I_SEM_REGULAR_RESULT_JAN-2025.pdf" target="_blank">
  📄 Click here to view marks memo
  </a>`;
  } else if (
  input.includes("r22 3rd year 1st sem results 2024") ||
  input.includes("r22 iii btech i sem results 2024") ||
  input.includes("r22 3 1 result 2024") ||
  input.includes("r22 3rd 1sem result 2024 ")
) {
  output = `✅ R22 III B.Tech I Sem Regular Results (Dec 2024):<br>
  <a href="https://anurag.ac.in/wp-content/uploads/2025/04/R22_III_BTECH_I_SEM_REGULAR_RESULTS_DEC-2024_rotated.pdf" target="_blank">
  📄 Click here to view marks memo
  </a>`;
  } else if (
  input.includes("r18 3-2 supply results 2024") ||
  input.includes("r15 3-2 supply results 2024") ||
  input.includes("r18 3rd year 2nd sem supply results 2024") ||
  input.includes("r15 3rd year 2nd sem supply results 2024") ||
  input.includes("r18 3 2 supply 2024") ||
  input.includes("r15 3 2 supply 2024")) {
  output = `✅ R18 / R15 III B.Tech II Sem Supply Results (Dec 2024):<br>
  <a href="https://anurag.ac.in/wp-content/uploads/2025/04/R18_R15_III_BTECH_II_SEM_SUPPLY_RESULTS_DEC-2024.pdf" target="_blank">
  📄 Click here to view supply results
  </a>`;
  } else if (
  input.includes("r22 3rd year 2nd sem results 2025") ||
  input.includes("r22 iii btech ii sem results 2025") ||
  input.includes("r22 3 2 results 2025") ||
  input.includes("r22 3rd 2nd sem results 2025")
) {
  output = `✅ R22 III B.Tech II Sem Regular Results (July 2025):<br>
  <a href="https://anurag.ac.in/wp-content/uploads/2025/08/R22_2023_BTECH_III_II_SEM_REGULAR_RESULTS_JULY-2025.pdf" target="_blank">
  📄 Click here to view marks memo
  </a>`;
  } else if (
  input.includes("r22 4th year 1st sem results 2025") ||
  input.includes("r22 iv btech i sem results 2025") ||
  input.includes("r22 4 1 result 2025") ||
  input.includes("r22 btech iv i sem results nov 2025")
) {
  output = `✅ R22 IV B.Tech I Sem Regular Results (Nov 2025):<br>
  <a href="https://anurag.ac.in/wp-content/uploads/2026/01/R22_2022_BTECH_IV_I_SEM_REGULAR_RESULTS_NOV_2025.pdf" target="_blank">
  📄 Click here to view results
  </a>`;
  } else if (
  input.includes("r22 3rd year 1st sem results nov 2025") ||
  input.includes("r22 iii btech i sem results nov 2025") ||
  input.includes("r22 3 1 result 2025") ||
  input.includes("r22 iii 1sem result nov 2025")
) {
  output = `✅ R22 III B.Tech I Sem Regular Results (Nov 2025):<br>
  <a href="https://anurag.ac.in/wp-content/uploads/2026/01/R22_2023_BTECH_III_I_SEM_REGULAR_RESULTS_NOV_2025-1.pdf" target="_blank">
  📄 Click here to view the results
  </a>`;
  } else if (
  input.includes("r22 2nd year 1st sem results 2025") ||
  input.includes("r22 ii btech i sem results 2025") ||
  input.includes("r22 2 1 result 2025") ||
  input.includes("r22 ii i sem result 2025")
) {
  output = `✅ R22 II B.Tech I Sem Regular Results (Dec 2025):<br>
  <a href="https://anurag.ac.in/wp-content/uploads/2026/01/R22_II_BTECH_I_SEM_REG__RESULTS_Dec_2025.pdf" target="_blank">
  📄 Click here to view results
  </a>`;

} else if (input.includes("campus")||input.includes("clg photo")||input.includes("college photo")||input.includes("clg img")||input.includes("ground")) {
  output = `
    <h3>📸 ANURAG ENGINEERING COLLEGE</h3>
    <div class="image-grid">
      <img src="https://anurag.ac.in/wp-content/uploads/2024/06/About-us-top.jpg">
      <img src="https://anurag.ac.in/wp-content/uploads/2024/07/About-ANRK-collage.jpg">
      <img src="https://anurag.ac.in/wp-content/uploads/2024/10/ANRK.jpg">
      <img src="https://anurag.ac.in/wp-content/uploads/2024/06/Placements-1-1.jpg">
      <img src="https://anurag.ac.in/wp-content/uploads/2020/06/Figure-106-400x284.jpg">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOD1-MXvLD090YAuPe2FoIg9rwjM2pyJeeww&s">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm3ZevyFmyyxtZClbzRbnby_UEANu59-36uA&s">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnq7j78oRT1gwtr3BH6rQhOYf1T5LQFQCKLg&s">
    </div>
  `;
  } else if(input.includes("r22 aiml syllabus") || input.includes("r22 syllabus") || input.includes("r22 aiml")){
    output = `R22 AIML Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/09/R22-CSEAIML-Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r22 eee syllabus") || input.includes("r22 syllabus") || input.includes("r22 eee")){
    output = `R22 EEE Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/06/EEE-R22-Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r22 civil syllabus") || input.includes("r22 syllabus") || input.includes("r22 civil")){
    output = `R22 CIVIL Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/06/R22-Civil-SYLLAUBUS.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r22 mech syllabus") || input.includes("r22 syllabus") || input.includes("r22 mech")){
    output = `R22 MECH Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/02/R22-Regulation-ME-Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r22 mba syllabus") || input.includes("r22 syllabus") || input.includes("r22 mba")){
    output = `R22 MBA Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2023/11/R22_MBA_SYLLABUS-17-11-2023.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r22 it syllabus") || input.includes("r22 syllabus") || input.includes("r22 it")){
    output = `R22 IT Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/08/R22-IT-TOTAL-SYLLABUS.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r22 ece syllabus") || input.includes("r22 syllabus") || input.includes("r22 ece")) {
    output = `R22 CSE Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/07/R22-ECE-FINAL-UPDATED-SYLLABUS.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r22 cse syllabus") || input.includes("r22 syllabus") || input.includes("r22 cse")) {
    output = `R22 CSE Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/07/R22-UPDATED-SYLLABUS.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r18 cse syllabus") || input.includes("r18 syllabus") || input.includes("r18 cse")) {
    output = `R18 CSE Syllabus: <a href="" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r18 civil syllabus") || input.includes("r18 syllabus") || input.includes("r18 civil")) {
    output = `R18 CIVIL Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2021/02/C1_R18_CE_Regulations_Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r18 ece syllabus") || input.includes("r18 syllabus") || input.includes("r18 ECE ")) {
    output = `R18 ECE Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2024/08/R18-ECE-SYLLABUS-UPDATED.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r18 eee syllabus") || input.includes("r18 syllabus") || input.includes("r18 eee")) {
    output = `R18 EEE Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2021/02/C1_R18_EEE_Regulations_Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r18 mech syllabus") || input.includes("r18 syllabus") || input.includes("r18 mech ")) {
    output = `R18 MECH Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2021/02/C1_R18_ME_Regulations_Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r25 mba syllabus") || input.includes("r25 syllabus") || input.includes("r25 mba")) {
    output = `R25 MBA Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/10/R25-MBA.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r25 cse syllabus") || input.includes("r25 syllabus") || input.includes("r25 cse")) {
    output = `R25 CSE Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/10/R25_BTech_CSE_I_II_Year_I_II_Semester_CS_CC_V2.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r25 it syllabus") || input.includes("r25 syllabus") || input.includes("r25 it")) {
    output = `R25 IT Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/10/R25_BTech_IT_I_II_Year_I_II_Semester_CS_CC_V2.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r25 aiml syllabus") || input.includes("r25 syllabus") || input.includes("r25 aiml")) {
    output = `R25 AIML Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/09/R25_BTech_CSEAIML-I-Year-Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r25 ece syllabus") || input.includes("r25 syllabus") || input.includes("r25 ece")) {
    output = `R25 ECE Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/10/R25_ECE_I__II_B.TECH_SYLLABUS.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r25 eee syllabus") || input.includes("r25 syllabus") || input.includes("r25 eee")) {
    output = `R25 EEE Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/10/EEE-R25-Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r25 civil syllabus") || input.includes("r25 syllabus") || input.includes("r25 civil")) {
    output = `R25 CIVIL Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2025/10/R25-Civil-Total-Syllaubus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r25 mech syllabus") || input.includes("r18 syllabus") || input.includes("r18 mech")) {
    output = `R25 MECH Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2021/02/C1_R18_ME_Regulations_Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("r15 mech syllabus") || input.includes("r15 syllabus") || input.includes("r15 mech ")) {
    output = `R15 MECH Syllabus: <a href="https://anurag.ac.in/wp-content/uploads/2017/04/MECH-R15-Syllabus.pdf" target="_blank">Click here to open Syllabus PDF</a>`;
  } else if(input.includes("anrk")){
    output ="ANURAG ENGINNERING COLLEGE"
  } else if(input.includes("civil faculty") || input.includes("civil staff")||input.includes("cv staff")||input.includes("cv faculity")) {
  output = `
  <div class="faculty-list">
    <h3>🏗 Civil Department Faculty</h3>
    <ul>

      <li>1: S. Naresh — HoD & Associate Professor — 
      <a href="mailto:snaresh.civil@anurag.ac.in" style="color:#FFD700;">snaresh.civil@anurag.ac.in</a></li>

      <li>2: DVNV Laxmi Alekhya — Assistant Professor — 
      <a href="mailto:dvnvalekhya.civil@anurag.ac.in" style="color:#FFD700;">dvnvalekhya.civil@anurag.ac.in</a></li>

      <li>3: G. Narender — Assistant Professor — 
      <a href="mailto:gnarendar.civil@anurag.ac.in" style="color:#FFD700;">gnarendar.civil@anurag.ac.in</a></li>

      <li>4: A. Shiva Krishna — Assistant Professor — 
      <a href="mailto:ashivakrishna.civil@anurag.ac.in" style="color:#FFD700;">ashivakrishna.civil@anurag.ac.in</a></li>

      <li>5: D. Sravanthi — Assistant Professor — 
      <a href="mailto:dsravanthi.civil@anurag.ac.in" style="color:#FFD700;">dsravanthi.civil@anurag.ac.in</a></li>

      <li>6: N. Satish — Assistant Professor — 
      <a href="mailto:nukapangusatish@gmail.com" style="color:#FFD700;">nukapangusatish@gmail.com</a></li>

      <li>7: K. Upendar — Assistant Professor — 
      <a href="mailto:kupender.civil@anurag.ac.in" style="color:#FFD700;">kupender.civil@anurag.ac.in</a></li>

      <li>8: K. Nagaraju — Assistant Professor — 
      <a href="mailto:knagaraju.civil@anurag.ac.in" style="color:#FFD700;">knagaraju.civil@anurag.ac.in</a></li>

      <li>9: SK Rahaman — Assistant Professor — 
      <a href="mailto:rahaman.civil@anurag.ac.in" style="color:#FFD700;">rahaman.civil@anurag.ac.in</a></li>

    </ul>
  </div>
  `;
  } else if(input.includes("about college")){
    output ="Welcome to Anurag Engineering College Anurag Engineering College was established in 2001. It stands as one of the most reputed and preferred colleges for engineering education in rural areas. Anurag has created a resourceful and inspiring academic ambience along with world class infrastructure. It is approved by AICTE New Delhi and affiliated to JNTU Hyderabad."
  } else if(input.includes("hs faculty") || 
          input.includes("humanities") ||
          input.includes("1st year staff")||input.includes("1st year faculity")||  
          input.includes("h&s staff")) {

  output = `
  <div class="faculty-list">
    <h3>🧪 Humanities & Sciences Department</h3>

    <h4>🔢 Mathematics</h4>
    <ul>
      <li>Dr. Y. Hari Krishna — Assistant Professor — 
      <a href="mailto:dryharikrishna.hs@anurag.ac.in" style="color:#FFD700;">dryharikrishna.hs@anurag.ac.in</a></li>

      <li>Mr. G. Venkata Krishna — Assistant Professor — 
      <a href="mailto:venkatakrishna.hs@anurag.ac.in" style="color:#FFD700;">venkatakrishna.hs@anurag.ac.in</a></li>

      <li>Mr. N CH Sridhar — Assistant Professor — 
      <a href="mailto:nchsridhar.hs@anurag.ac.in" style="color:#FFD700;">nchsridhar.hs@anurag.ac.in</a></li>

      <li>Mr. R. Edukondalu — Assistant Professor — 
      <a href="mailto:redukondalu.hs@anurag.ac.in" style="color:#FFD700;">redukondalu.hs@anurag.ac.in</a></li>

      <li>Mrs. V. Kavitha — Assistant Professor — 
      <a href="mailto:vkavitha.hs@anurag.ac.in" style="color:#FFD700;">vkavitha.hs@anurag.ac.in</a></li>

      <li>Mr. S. Jeevan Reddy — Assistant Professor — 
      <a href="mailto:sjeevanreddy.hs@anurag.ac.in" style="color:#FFD700;">sjeevanreddy.hs@anurag.ac.in</a></li>

      <li>Mr. Y. Mohan Babu — Assistant Professor — 
      <a href="mailto:ymohanbabu.hs@anurag.ac.in" style="color:#FFD700;">ymohanbabu.hs@anurag.ac.in</a></li>

      <li>Mr. V. Nageshwar Reddy — Assistant Professor — 
      <a href="mailto:vnageswarreddy.hs@anurag.ac.in" style="color:#FFD700;">vnageswarreddy.hs@anurag.ac.in</a></li>

      <li>Mr. G. Venkata Ramudu — Assistant Professor — 
      <a href="mailto:gvenkataramudu.hs@anurag.ac.in" style="color:#FFD700;">gvenkataramudu.hs@anurag.ac.in</a></li>
    </ul>

    <h4>🔬 Physics</h4>
    <ul>
      <li>Dr. Sk. Ummar Pasha — HoD & Assistant Professor — 
      <a href="mailto:drskumarpasha.hs@anurag.ac.in" style="color:#FFD700;">drskumarpasha.hs@anurag.ac.in</a></li>

      <li>Dr. E. Sivanagi Reddy — Assistant Professor — 
      <a href="mailto:dresivanagireddy.hs@anurag.ac.in" style="color:#FFD700;">dresivanagireddy.hs@anurag.ac.in</a></li>

      <li>Mrs. Y. Sridevi — Assistant Professor — 
      <a href="mailto:ysridevi.hs@anurag.ac.in" style="color:#FFD700;">ysridevi.hs@anurag.ac.in</a></li>

      <li>Mr. YVN. Damodara Rao — Assistant Professor — 
      <a href="mailto:yvndamodararao.hs@anurag.ac.in" style="color:#FFD700;">yvndamodararao.hs@anurag.ac.in</a></li>

      <li>Mr. P. Suresh — Assistant Professor — 
      <a href="mailto:psuresh.hs@anurag.ac.in" style="color:#FFD700;">psuresh.hs@anurag.ac.in</a></li>
    </ul>

    <h4>🧫 Chemistry</h4>
    <ul>
      <li>Dr. D. Hariprasad — Assistant Professor — 
      <a href="mailto:drdhariprasad.hs@anurag.ac.in" style="color:#FFD700;">drdhariprasad.hs@anurag.ac.in</a></li>

      <li>Dr. S. Pulla Reddy — Assistant Professor — 
      <a href="mailto:drspullareddy.hs@anurag.ac.in" style="color:#FFD700;">drspullareddy.hs@anurag.ac.in</a></li>

      <li>Dr. S. Rajani — Assistant Professor — 
      <a href="mailto:drsrajani.hs@anurag.ac.in" style="color:#FFD700;">drsrajani.hs@anurag.ac.in</a></li>

      <li>Mr. K. Srinivas — Assistant Professor — 
      <a href="mailto:ksrinivas.hs@anurag.ac.in" style="color:#FFD700;">ksrinivas.hs@anurag.ac.in</a></li>

      <li>Mr. H. Venkateswararao — Assistant Professor — 
      <a href="mailto:venkateswararao.hs@anurag.ac.in" style="color:#FFD700;">venkateswararao.hs@anurag.ac.in</a></li>

      <li>Dr. D. Sreenu — Assistant Professor — 
      <a href="mailto:drdsreenu.hs@anurag.ac.in" style="color:#FFD700;">drdsreenu.hs@anurag.ac.in</a></li>
    </ul>

    <h4>📘 English</h4>
    <ul>
      <li>Mr. D. Panduranga Rao — Assistant Professor — 
      <a href="mailto:pandurangarao.hs@anurag.ac.in" style="color:#FFD700;">pandurangarao.hs@anurag.ac.in</a></li>

      <li>Dr. K. Ramesh — Assistant Professor — 
      <a href="mailto:drkramesh.hs@anurag.ac.in" style="color:#FFD700;">drkramesh.hs@anurag.ac.in</a></li>

      <li>Dr. A. Aravind — Assistant Professor — 
      <a href="mailto:draaravind.hs@anurag.ac.in" style="color:#FFD700;">draaravind.hs@anurag.ac.in</a></li>

      <li>Mr. G. Venkateswarlu — Assistant Professor — 
      <a href="mailto:gvenkateswarlu.hs@anurag.ac.in" style="color:#FFD700;">gvenkateswarlu.hs@anurag.ac.in</a></li>

      <li>Mr. J. Poorna Kumar — Assistant Professor — 
      <a href="mailto:jpoornakumar.hs@anurag.ac.in" style="color:#FFD700;">jpoornakumar.hs@anurag.ac.in</a></li>

      <li>Mr. P. Dasardha — Assistant Professor — 
      <a href="mailto:pdasaradha.hs@anurag.ac.in" style="color:#FFD700;">pdasaradha.hs@anurag.ac.in</a></li>

      <li>Mrs. K. Sreeja — Assistant Professor — 
      <a href="mailto:ksreeja.hs@anurag.ac.in" style="color:#FFD700;">ksreeja.hs@anurag.ac.in</a></li>
    </ul>

    <h4>📚 Others</h4>
    <ul>
      <li>Dr. G. Saiprasad — Librarian — 
      <a href="mailto:dr.gsaiprasad.hs@anurag.ac.in" style="color:#FFD700;">dr.gsaiprasad.hs@anurag.ac.in</a></li>

      <li>Mr. P. Kanakaiah — Physical Director — 
      <a href="mailto:kanakaiah.hs@anurag.ac.in" style="color:#FFD700;">kanakaiah.hs@anurag.ac.in</a></li>

      <li>Mr. K. Nagaraju — Physical Director — 
      <a href="mailto:knagaraju.hs@anurag.ac.in" style="color:#FFD700;">knagaraju.hs@anurag.ac.in</a></li>

      <li>Mrs. Sk. Hafeeza — Physical Director</li>
    </ul>

  </div>
  `;

  } else if(input.includes("mech faculty") ||
          input.includes("mech faculity") ||
          input.includes("mech staff")||
          input.includes("mechanical faculty") || 
          input.includes("mechanical staff")) {

  output = `
  <div class="faculty-list">
    <h3> ⚙ Mechanical Department Faculty</h3>
    <ul>

      <li>1: Mr. K. Veeranjaneyulu — M.Tech., (Ph.D) — Associate Professor</li>

      <li>2: Mr. L. Ramesh — M.Tech — Assistant Professor</li>

      <li>3: Mr. P. Chittibabu — M.Tech — Assistant Professor</li>

      <li>4: Mr. Y. Rajesh Khanna — M.Tech — Assistant Professor</li>

      <li>5: Mr. J. Naveen — M.Tech — Assistant Professor</li>

      <li>6: Mr. E. Ramesh — M.Tech — Assistant Professor</li>

    </ul>
  </div>
  `;
  } else if(input.includes("eee faculty") || input.includes("eee staff")) {
  output = `
  <div class="faculty-list">
    <h3>💡 EEE Department Faculty</h3>
    <ul>

      <li>1: Dr. T. Suresh Kumar — Professor & Principal — 
      <a href="mailto:principal@anurag.ac.in" style="color:#FFD700;">principal@anurag.ac.in</a></li>

      <li>2: Dr. J. Srinivas Rao — Associate Professor — 
      <a href="mailto:srinivasrao.eee@anurag.ac.in" style="color:#FFD700;">srinivasrao.eee@anurag.ac.in</a></li>

      <li>3: T. Raghu — Associate Professor & HOD — 
      <a href="mailto:hod.eee@anurag.ac.in" style="color:#FFD700;">hod.eee@anurag.ac.in</a></li>

      <li>4: K. Rajani — Assistant Professor — 
      <a href="mailto:krajani.eee@anurag.ac.in" style="color:#FFD700;">krajani.eee@anurag.ac.in</a></li>

      <li>5: S. Yasoda Krishna — Assistant Professor — 
      <a href="mailto:yasodakrishna.eee@anurag.ac.in" style="color:#FFD700;">yasodakrishna.eee@anurag.ac.in</a></li>

      <li>6: M. Srinu — Assistant Professor — 
      <a href="mailto:srinu.eee@anurag.ac.in" style="color:#FFD700;">srinu.eee@anurag.ac.in</a></li>

      <li>7: B. Srinu — Assistant Professor — 
      <a href="mailto:boillasrinu.eee@anurag.ac.in" style="color:#FFD700;">boillasrinu.eee@anurag.ac.in</a></li>

      <li>8: P. Paramesh — Assistant Professor — 
      <a href="mailto:pparamesh.eee@anurag.ac.in" style="color:#FFD700;">pparamesh.eee@anurag.ac.in</a></li>

      <li>9: K. Rama Krishna — Assistant Professor — 
      <a href="mailto:bramakrishna.eee@anurag.ac.in" style="color:#FFD700;">bramakrishna.eee@anurag.ac.in</a></li>

      <li>10: N. Prasanna — Assistant Professor — 
      <a href="mailto:Nprasanna.eee@anurag.ac.in" style="color:#FFD700;">Nprasanna.eee@anurag.ac.in</a></li>

      <li>11: Mr. J. Suman — Assistant Professor — 
      <a href="mailto:jsuman.eee@anurag.ac.in" style="color:#FFD700;">jsuman.eee@anurag.ac.in</a></li>

      <li>12: Mr. Md. Abdul Razzak — Assistant Professor — 
      <a href="mailto:mdabdulrazzaq.eee@anurag.ac.in" style="color:#FFD700;">mdabdulrazzaq.eee@anurag.ac.in</a></li>

    </ul>
  </div>
  `;
  
 } else if(input.includes("it faculity") || input.includes("it staff")) {
  output = `
  <div class="faculty-list">
    <h3>💻 IT Department Faculty</h3>
    <ul>
      <li>1: Kambhampati Vijay Kumar — HoD & Assistant Professor — <a href="mailto:hod.inf@anurag.ac.in"style="color:#FFD700;">hod.inf@anurag.ac.in</a></li>
      <li>2: Dr. Subramanyam Vadlamani — Associate Professor — <a href="mailto:drvmsubramanyam.it@anurag.ac.in"style="color:#FFD700;">drvmsubramanyam.it@anurag.ac.in</a></li>
      <li>3: Sarellu Govinda Raju — Assistant Professor — <a href="mailto:sgovindaraju.it@anurag.ac.in"style="color:#FFD700;">sgovindaraju.it@anurag.ac.in</a></li>
      <li>4: Vadlamudi Sujitha — Assistant Professor — <a href="mailto:sujithav.it@anurag.ac.in" style="color:#FFD700;">sujithav.it@anurag.ac.in</a></li>
      <li>5: Yerabolu Rajyalaxmi — Assistant Professor — <a href="mailto:yrajyalaxmi.it@anurag.ac.in" style="color:#FFD700;">yrajyalaxmi.it@anurag.ac.in</a></li>
      <li>6: Shilpa — Assistant Professor — <a href="mailto:shilpa.it@anurag.ac.in" style="color:#FFD700;>shilpa.it@anurag.ac.in </a></li>
      <li>7: Mohammad Raziuddin — Assistant Professor — <a href="mailto:mdraziuddin.it@anurag.ac.in" style="color:#FFD700;">mdraziuddin.it@anurag.ac.in</a></li>
      <li>8: Vemuri Priyanka — Assistant Professor — <a href="mailto:vpriyanka.it@anurag.ac.in" style="color:#FFD700;">vpriyanka.it@anurag.ac.in</a></li>
      <li>9: Payili Kishore — Assistant Professor — <a href="mailto:pkishore.cse@anurag.ac.in" style="color:#FFD700;">pkishore.cse@anurag.ac.in</a></li>
      <li>10: Kancharla Anusha — Assistant Professor — <a href="mailto:anushak.cse@anurag.ac.in" style="color:#FFD700;">anushak.cse@anurag.ac.in</a></li>
      <li>11: Jyothi Vadlamudi — Assistant Professor — <a href="mailto:Jyothiv.cse@anurag.ac.in" style="color:#FFD700;">Jyothiv.cse@anurag.ac.in</a></li>
      <li>12: Pitta Bhavani — Assistant Professor — <a href="mailto:pbhavani.cse@anurag.ac.in" style="color:#FFD700;">pbhavani.cse@anurag.ac.in</a></li>
      <li>13: Kotta Bikshapati — Assistant Professor — <a href="mailto:kbikshapati.cse@anurag.ac.in" style="color:#FFD700;">kbikshapati.cse@anurag.ac.in</a></li>
      <li>14: Lavudya Ramesh — Assistant Professor — <a href="mailto:ramesh.mech@anurag.ac.in" style="color:#FFD700;">ramesh.mech@anurag.ac.in</a></li>
    </ul>
  </div>
  `;
} else if(input.includes("cse faculity")||input.includes("cse staff")){
    output = `
<div class="faculty-list">
  <h3>💻 CSE Department Faculty</h3>
  <ul>
    <li>1: Dr. Naga Pawan Y V R — Associate Professor — <a href="mailto:nagapawan.cse@anurag.ac.in" style="color:#FFD700;">nagapawan.cse@anurag.ac.in</a></li>
    <li>2: Dr. Maganti Venkata Siva Prasad — Professor — <a href="mailto:drmsivaprasad@anurag.ac.in" style="color:#FFD700;">drmsivaprasad@anurag.ac.in</a></li>
    <li>3: Dr. Karra Srinivasa Reddy — Professor — <a href="mailto:drksrinivasareddy.ece@anurag.ac.in" style="color:#FFD700;">drksrinivasareddy.ece@anurag.ac.in</a></li>
    <li>4: Dr. Ch Naga Santhosh Kumar — Associate Professor — <a href="mailto:drchnsanthoshkumar.cse@anurag.ac.in" style="color:#FFD700;">drchnsanthoshkumar.cse@anurag.ac.in</a></li>
    <li>5: Dr. Srinivas Rao Janiga — Associate Professor — <a href="mailto:srinivasrao.eee@anurag.ac.in" style="color:#FFD700;">srinivasrao.eee@anurag.ac.in</a></li>
    <li>6: Dr. Terala Venkata Suresh Kumar — Associate Professor — <a href="mailto:drtvsureshkumar.ece@anurag.ac.in" style="color:#FFD700;">drtvsureshkumar.ece@anurag.ac.in</a></li>
    <li>7: Masireddy Sada Laxmi — Assistant Professor — <a href="mailto:msadalaxmi.cse@anurag.ac.in" style="color:#FFD700;">msadalaxmi.cse@anurag.ac.in</a></li>
    <li>8: Veeranjaneyulu Kanaparthi — Assistant Professor — <a href="mailto:veeranjaneyulu.mech@anurag.ac.in" style="color:#FFD700;">veeranjaneyulu.mech@anurag.ac.in</a></li>
    <li>9: Nareshkumar Kokkireni — Assistant Professor — <a href="mailto:nareshk03@anurag.ac.in" style="color:#FFD700;">nareshk03@anurag.ac.in</a></li>
    <li>10: Vijayasree Jujjuru — Assistant Professor — <a href="mailto:vijayashreeit@anurag.ac.in" style="color:#FFD700;">vijayashreeit@anurag.ac.in</a></li>
    <li>11: Chakka Krishna Prasad — Assistant Professor — <a href="mailto:krishnaprasadcse@anurag.ac.in" style="color:#FFD700;">krishnaprasadcse@anurag.ac.in</a></li>
    <li>12: Anusha Merugu — Assistant Professor — <a href="mailto:manusha.cse@anurag.ac.in" style="color:#FFD700;">manusha.cse@anurag.ac.in</a></li>
    <li>13: Lakkakula Hari Prasad — Assistant Professor — <a href="mailto:lhariprasad.ece@anurag.ac.in" style="color:#FFD700;">lhariprasad.ece@anurag.ac.in</a></li>
    <li>14: Chejarla Venkata Navi — Assistant Professor — <a href="mailto:chvenkatnavi.cse@anurag.ac.in" style="color:#FFD700;">chvenkatnavi.cse@anurag.ac.in</a></li>
    <li>15: Banothu Nageswar Rao — Assistant Professor — <a href="mailto:nageshwarrao.cse@anurag.ac.in" style="color:#FFD700;">nageshwarrao.cse@anurag.ac.in</a></li>
    <li>16: Mamatha Chappidi — Assistant Professor — <a href="mailto:chmamatha.cse@anurag.ac.in" style="color:#FFD700;">chmamatha.cse@anurag.ac.in</a></li>
    <li>17: Pagadala Janaki — Assistant Professor — <a href="mailto:pjanaki.cse@anurag.ac.in" style="color:#FFD700;">pjanaki.cse@anurag.ac.in</a></li>
    <li>18: L Naga Venkata Kartheek Gopu — Assistant Professor — <a href="mailto:kartheek.cse@anurag.ac.in" style="color:#FFD700;">kartheek.cse@anurag.ac.in</a></li>
    <li>19: Siva Kumar Nukalapati — Assistant Professor — <a href="mailto:nsivakumar.cse@anurag.ac.in" style="color:#FFD700;">nsivakumar.cse@anurag.ac.in</a></li>
    <li>20: Banothu Govindarao — Assistant Professor — <a href="mailto:govindarao.cse@anurag.ac.in" style="color:#FFD700;">govindarao.cse@anurag.ac.in</a></li>
    <li>21: Guntaka Prashanthi — Assistant Professor — <a href="mailto:gprashanthi.cse@anurag.ac.in" style="color:#FFD700;">gprashanthi.cse@anurag.ac.in</a></li>
    <li>22: Pemmasani Hema Sai — Assistant Professor — <a href="mailto:phemasai.cse@anurag.ac.in" style="color:#FFD700;">phemasai.cse@anurag.ac.in</a></li>
    <li>23: G. Renuka — Assistant Professor — <a href="mailto:grenuka.cse@anurag.ac.in" style="color:#FFD700;">grenuka.cse@anurag.ac.in</a></li>
    <li>24: Abdul Gafar Mohammed — Assistant Professor — <a href="mailto:abdulgafar.cse@anurag.ac.in" style="color:#FFD700;">abdulgafar.cse@anurag.ac.in</a></li>
    <li>25: Dr. Mandakini Kothapalli — Assistant Professor — <a href="mailto:kmandakini@anurag.ac.in" style="color:#FFD700;">kmandakini@anurag.ac.in</a></li>
    <li>26: Nirmala Neelagiri — Assistant Professor — <a href="mailto:chnirmala.cse@anurag.ac.in" style="color:#FFD700;">chnirmala.cse@anurag.ac.in</a></li>
    <li>27: Dr. Kancharla Bullibabu — Assistant Professor — <a href="mailto:kbullibabu.cse@anurag.ac.in" style="color:#FFD700;">kbullibabu.cse@anurag.ac.in</a></li>
    <li>28: Vidyasagar Chunduru — Assistant Professor — <a href="mailto:chsagar.mca@gmail.com" style="color:#FFD700;">chsagar.mca@gmail.com</a></li>
    <li>29: Jyothi Vemuri — Assistant Professor — <a href="mailto:vemurijyothi.cse@anurag.ac.in" style="color:#FFD700;">vemurijyothi.cse@anurag.ac.in</a></li>
    <li>30: S. Sowjanya — Assistant Professor — <a href="mailto:ssowjanya.cse@anurag.ac.in" style="color:#FFD700;">ssowjanya.cse@anurag.ac.in</a></li>
    <li>31: V. Ramadevi — Assistant Professor — <a href="mailto:vramadevi.cse@anurag.ac.in" style="color:#FFD700;">vramadevi.cse@anurag.ac.in</a></li>
        </ul>
  </div>
  `;
} else if (input.includes("aiml faculity") || 
         input.includes("aiml staff") || 
         input.includes("cse aiml")) {

  output = `
  <div class="faculty-list">
    <h3>🤖 CSE (AI & ML) Department Faculty</h3>
    <ul>

      <li>6009: T. Indira Priyadarshini — Assistant Professor, HOD —
      <a href="mailto:hod.cseaiml@anurag.ac.in" style="color:#FFD700;">hod.cseaiml@anurag.ac.in</a></li>

      <li>5013: Dr. M. Murugesan — Professor —
      <a href="mailto:drmmurugesan.cse@anurag.ac.in" style="color:#FFD700;">drmmurugesan.cse@anurag.ac.in</a></li>

      <li>6014: Dr. G. John Babu — Associate Professor —
      <a href="mailto:drgjohnbabu.aiml@anurag.ac.in" style="color:#FFD700;">drgjohnbabu.aiml@anurag.ac.in</a></li>

      <li>6019: Dr. M. Sarada — Associate Professor —
      <a href="mailto:drmsarada.aiml@anurag.ac.in" style="color:#FFD700;">drmsarada.aiml@anurag.ac.in</a></li>

      <li>6016: Dr. P. Suresh — Associate Professor —
      <a href="mailto:drpsuresh.aiml@anurag.ac.in" style="color:#FFD700;">drpsuresh.aiml@anurag.ac.in</a></li>

      <li>6015: Dr. M. Manoj Kumar — Associate Professor —
      <a href="mailto:drmmanojkumar.aiml@anurag.ac.in" style="color:#FFD700;">drmmanojkumar.aiml@anurag.ac.in</a></li>

      <li>6001: Y. Laxmi Prasanna — Assistant Professor —
      <a href="mailto:laxmiprasanna.aiml@anurag.ac.in" style="color:#FFD700;">laxmiprasanna.aiml@anurag.ac.in</a></li>

      <li>2002: T. Raghu — Assistant Professor —
      <a href="mailto:raghu.eee@anurag.ac.in" style="color:#FFD700;">raghu.eee@anurag.ac.in</a></li>

      <li>6004: R. Jayamma — Assistant Professor —
      <a href="mailto:jayarairala.aiml@anurag.ac.in" style="color:#FFD700;">jayarairala.aiml@anurag.ac.in</a></li>

      <li>5038: V. Jeevanbabu — Assistant Professor —
      <a href="mailto:varajeevanbabu.cse@anurag.ac.in" style="color:#FFD700;">varajeevanbabu.cse@anurag.ac.in</a></li>

      <li>6011: C. Sarath Kumar — Assistant Professor —
      <a href="mailto:sarathkumarc.aiml@anurag.ac.in" style="color:#FFD700;">sarathkumarc.aiml@anurag.ac.in</a></li>

      <li>6018: N. Chaitanya Reddy — Assistant Professor —
      <a href="mailto:nchaitanya.aiml@anurag.ac.in" style="color:#FFD700;">nchaitanya.aiml@anurag.ac.in</a></li>

      <li>5023: N. Mownika — Assistant Professor —
      <a href="mailto:mounikacse@anurag.ac.in" style="color:#FFD700;">mounikacse@anurag.ac.in</a></li>

      <li>6007: M. Anusha Reddy — Assistant Professor —
      <a href="mailto:anusha_reddyaiml@anurag.ac.in" style="color:#FFD700;">anusha_reddyaiml@anurag.ac.in</a></li>

      <li>6005: Y. Krishnaveni — Assistant Professor —
      <a href="mailto:krishnaveniyaiml@anurag.ac.in" style="color:#FFD700;">krishnaveniyaiml@anurag.ac.in</a></li>

      <li>5011: MD. Ayub Khan — Assistant Professor —
      <a href="mailto:mdayubkhan.cse@anurag.ac.in" style="color:#FFD700;">mdayubkhan.cse@anurag.ac.in</a></li>

      <li>6020: P. Naga Kalyan — Assistant Professor —
      <a href="mailto:Pnagakalyan.aiml@anurag.ac.in" style="color:#FFD700;">Pnagakalyan.aiml@anurag.ac.in</a></li>

      <li>6021: T. Lakshman Rao — Assistant Professor —
      <a href="mailto:tlakshmanrao.aiml@anurag.ac.in" style="color:#FFD700;">tlakshmanrao.aiml@anurag.ac.in</a></li>

      <li>5047: D. Ganga Rani — Assistant Professor —
      <a href="mailto:dgangarani.cse@anurag.ac.in" style="color:#FFD700;">dgangarani.cse@anurag.ac.in</a></li>

      <li>5020: V. Jyothi — Assistant Professor —
      <a href="mailto:jyothiv.cse@anurag.ac.in" style="color:#FFD700;">jyothiv.cse@anurag.ac.in</a></li>

      <li>5032: P. Bhavani — Assistant Professor —
      <a href="mailto:pbhavani.cse@anurag.ac.in" style="color:#FFD700;">pbhavani.cse@anurag.ac.in</a></li>

      <li>6017: N. Naga Subba Rao — Assistant Professor —
      <a href="mailto:nnagasubbarao.aiml@anurag.ac.in" style="color:#FFD700;">nnagasubbarao.aiml@anurag.ac.in</a></li>

      <li>6003: R. Anvesh — Assistant Professor —
      <a href="mailto:anvesh.aiml@anurag.ac.in" style="color:#FFD700;">anvesh.aiml@anurag.ac.in</a></li>

      <li><strong>V. Lingaraju — Programmer</strong></li>

    </ul>
  </div>
  `;
     
  } else if (input.includes("ece faculity") || 
         input.includes("ece staff") || 
         input.includes("ece department")) {

  output = `
  <div class="faculty-list">
    <h3>📡 ECE Department Faculty</h3>
    <ul>

      <li>4021: Dr. Gundimeda Venkata Hari Prasad — HoD, Professor —
      <a href="mailto:drgvhariprasad.ece@anurag.ac.in" style="color:#FFD700;">drgvhariprasad.ece@anurag.ac.in</a></li>

      <li>4019: Dr. Inumula Veeraraghava Rao — Associate Professor —
      <a href="mailto:driveeraraghavarao@anurag.ac.in" style="color:#FFD700;">driveeraraghavarao@anurag.ac.in</a></li>

      <li>4028: Dr. Venkata Ramakrishna Nandyala — Associate Professor —
      <a href="mailto:drnvenkataramakrishna.ece@anurag.ac.in" style="color:#FFD700;">drnvenkataramakrishna.ece@anurag.ac.in</a></li>

      <li>4001: Basha Maloth — Associate Professor —
      <a href="mailto:mbasha.ece@anurag.ac.in" style="color:#FFD700;">mbasha.ece@anurag.ac.in</a></li>

      <li>4023: V.E. Neela Rao — Assistant Professor —
      <a href="mailto:veswaraneelarao.ece@anurag.ac.in" style="color:#FFD700;">veswaraneelarao.ece@anurag.ac.in</a></li>

      <li>4020: Ravi Kumar Gudupudi — Assistant Professor —
      <a href="mailto:gravikumar.ece@anurag.ac.in" style="color:#FFD700;">gravikumar.ece@anurag.ac.in</a></li>

      <li>4002: Gopathi Shobha — Assistant Professor —
      <a href="mailto:gshobha.ece@anurag.ac.in" style="color:#FFD700;">gshobha.ece@anurag.ac.in</a></li>

      <li>4003: Kalyani Vattikuti — Assistant Professor —
      <a href="mailto:vkalyani.ece@anurag.ac.in" style="color:#FFD700;">vkalyani.ece@anurag.ac.in</a></li>

      <li>4008: David Valaparla — Assistant Professor —
      <a href="mailto:vdavid.ece@anurag.ac.in" style="color:#FFD700;">vdavid.ece@anurag.ac.in</a></li>

      <li>4009: Fareed Ahamad Mohammad — Assistant Professor —
      <a href="mailto:mdfareedahamad.ece@anurag.ac.in" style="color:#FFD700;">mdfareedahamad.ece@anurag.ac.in</a></li>

      <li>4016: Swetha Burugu — Assistant Professor —
      <a href="mailto:bswetha.ece@anurag.ac.in" style="color:#FFD700;">bswetha.ece@anurag.ac.in</a></li>

      <li>4017: Thammishetty Narsimha Rao — Assistant Professor —
      <a href="mailto:tnarasimharao.ece@anurag.ac.in" style="color:#FFD700;">tnarasimharao.ece@anurag.ac.in</a></li>

      <li>4018: Ramakrishna Karlapudi — Assistant Professor —
      <a href="mailto:kramakrishna.ece@anurag.ac.in" style="color:#FFD700;">kramakrishna.ece@anurag.ac.in</a></li>

      <li>4015: Banavathu Nagaraju — Assistant Professor —
      <a href="mailto:bnagaraju.ece@anurag.ac.in" style="color:#FFD700;">bnagaraju.ece@anurag.ac.in</a></li>

      <li>4010: Shirisha Doddaku — Assistant Professor —
      <a href="mailto:dshirisha.ece@anurag.ac.in" style="color:#FFD700;">dshirisha.ece@anurag.ac.in</a></li>

      <li>4004: Vakita Leelashyam — Assistant Professor —
      <a href="mailto:vleelashyam.ece@anurag.ac.in" style="color:#FFD700;">vleelashyam.ece@anurag.ac.in</a></li>

      <li>4022: Podili Ramu — Assistant Professor —
      <a href="mailto:pramu.ece@anurag.ac.in" style="color:#FFD700;">pramu.ece@anurag.ac.in</a></li>

      <li>4007: Jangam Sujitha — Assistant Professor —
      <a href="mailto:jsujitha.ece@anurag.ac.in" style="color:#FFD700;">jsujitha.ece@anurag.ac.in</a></li>

      <li>4011: Panugothu Rajesh Naik — Assistant Professor —
      <a href="mailto:prajeshnaik.ece@anurag.ac.in" style="color:#FFD700;">prajeshnaik.ece@anurag.ac.in</a></li>

      <li>4005: Rajeev Naik Dharavath — Assistant Professor —
      <a href="mailto:drajeevnaik.ece@anurag.ac.in" style="color:#FFD700;">drajeevnaik.ece@anurag.ac.in</a></li>

      <li>4012: Venkateswarlu Nalluri — Assistant Professor —
      <a href="mailto:nvenkateswarlu.ece@anurag.ac.in" style="color:#FFD700;">nvenkateswarlu.ece@anurag.ac.in</a></li>

      <li>4026: Rayapudi Bhuvaneswari — Assistant Professor —
      <a href="mailto:rbhuvaneswari.ece@anurag.ac.in" style="color:#FFD700;">rbhuvaneswari.ece@anurag.ac.in</a></li>

      <li>4027: Priyanka Munukuntla — Assistant Professor —
      <a href="mailto:mpriyanka.ece@anurag.ac.in" style="color:#FFD700;">mpriyanka.ece@anurag.ac.in</a></li>

    </ul>
  </div>
  `;

  } else if (input.includes("what is my channel name")) {
    output = "College Coders, Currently JavaScript series is going on! ";
  } else if (input.includes("what is your name")) {
    output = "My name is ANRK AI, I'm a chatbot.";
  } else if (input.includes("location")||input.includes("clg location")||input.includes("college")) {
    output = "Anurag Engineering College, Ananthagiri (V & M),Suryapet District,Telangana – 508206..";
  } else if (input.includes("tell me a joke")) {
    output =
      "Why do programmers prefer dark mode?\nBecause the light attracts bugs! 😄";
} else if (
    input.includes("placements hod") || input.includes("placement head") || input.includes("placements hod photo")
) {
  output = `
  <div class="hod-card">
    <h3>🎓 Placements HOD — Dr. K. Srinivas Reddy</h3>

    <img src="https://anurag.ac.in/wp-content/uploads/2024/06/Placements-HOD.jpg"
         alt="Placements HOD Photo">

    <p>Head of Department, Placements<br>
    Contact: 📞 9553122299, 📧 <a href="mailto:hod.placements@anurag.ac.in" style="color:#00FFFF;">hod.placements@anurag.ac.in</a></p>
  </div>
  `;

} else if (
   input.includes("placement faculity")||input.includes("placement staff")||input.includes("placement team")
) {
  output = `
  <div style="
      padding:20px;
      border-radius:12px;
      background:linear-gradient(135deg,#0f2027,#203a43,#2c5364);
      box-shadow:0 6px 15px rgba(0,0,0,0.3);
      color:white;
      max-height:400px;
      overflow-y:auto;">

    <h3 style="text-align:center;color:#FFD700;font-size:22px;">
      🎓 Training & Placement Team
    </h3>
    <hr style="border:1px solid rgba(255,255,255,0.3);">

    <p><b>Ch Vidyasagar</b> – Training & Placement Officer  
    <br>📧 <a href="mailto:placements@anurag.ac.in" style="color:#00FFFF;">placements@anurag.ac.in</a> | 📞9553122279</p>

    <p><b>N Venkateswarlu</b> – Assistant Training & Placement Officer  
    <br>📧 <a href="mailto:atpo@anurag.ac.in" style="color:#00FFFF;">atpo@anurag.ac.in</a></p>

    <p><b>A. Shiva Krishna</b> – Civil Placement Coordinator  
    <br>📧 <a href="mailto:placements.civil@anurag.ac.in" style="color:#00FFFF;">placements.civil@anurag.ac.in</a></p>

    <p><b>G Ravi Kumar</b> – ECE Placement Coordinator  
    <br>📧 <a href="mailto:placements.ece@anurag.ac.in" style="color:#00FFFF;">placements.ece@anurag.ac.in</a></p>

    <p><b>S. Upendar</b> – MBA Placement Coordinator  
    <br>📧 <a href="mailto:placements.mba@anurag.ac.in" style="color:#00FFFF;">placements.mba@anurag.ac.in</a></p>

    <p><b>S Yasoda Krishna</b> – EEE Placement Coordinator  
    <br>📧 <a href="mailto:placements.eee@anurag.ac.in" style="color:#00FFFF;">placements.eee@anurag.ac.in</a></p>

    <p><b>J Vijaya Sree</b> – CSE Placement Coordinator  
    <br>📧 <a href="mailto:placements.cse@anurag.ac.in" style="color:#00FFFF;">placements.cse@anurag.ac.in</a></p>

    <p><b>V Leelashyam</b> – Polytechnic Placement Coordinator  
    <br>📧 <a href="mailto:placements.diploma@anurag.ac.in" style="color:#00FFFF;">placements.diploma@anurag.ac.in</a></p>

    <p><b>Mohammad Raziuddin</b> – IT Placement Coordinator  
    <br>📧 <a href="mailto:placements.it@anurag.ac.in" style="color:#00FFFF;">placements.it@anurag.ac.in</a></p>

    <p><b>P. Naga Kalyan</b> – AIML Placement Coordinator  
    <br>📧 <a href="mailto:placements.aiml@anurag.ac.in" style="color:#00FFFF;">placements.aiml@anurag.ac.in</a></p>

  </div>
  `;



  }else if (
  input.includes("cse hod photo") ||
  input.includes("cse hod") ||
  input.includes("Head of Department CSE")||
  input.includes( "cse head") ||
  input.includes("cse hod img")
) {
  output = `
<div class="hod-card">
  <h3>👨‍🏫 CSE HOD — Dr.Y.V.R.Naga Pawan</h3>

  <img src="https://anurag.ac.in/wp-content/uploads/2024/10/ynpawan.jpeg"
       alt="CSE HOD Photo">

  <p>
    Head of Department, CSE<br>
    Dr. Y. V. R. Naga Pawan, M.Tech., Ph.D, LMISTE, Senior Member ACM, LMCSI,Contact Us, Head of the Department 📞 9553122275,📧 hod.cse@anurag.ac.in
  </p>
</div>
`;
  }else if(
  input.includes("aiml hod")||
  input.includes("aiml hod photo") ||
  input.includes( "aiml head") ||
  input.includes("Head of Department aiml")||
  input.includes("aiml hod img")
) {
    output = `
  <div class="hod-card">
    <h3>👩‍🏫 AIML HOD — Dr.Indira Priyadarshini</h3>

    <img src="https://anurag.ac.in/wp-content/uploads/2024/08/CSEAIML-HOD.jpg"
         alt="AIML HOD Photo">

    <p>
      Head of Department, AIML<br>
      Dr. Indira Priyadarshini.T M. Tech(Ph.D), Contact Us, Head of the Department, 📞9553996388,📧 hod.cseaiml@anurag.ac.in
    </p>
  </div>
  `;
  } else if(input.includes("it hod")||
  input.includes("it hod photo") ||
  input.includes("Head of Department it") ||
  input.includes( "it head") ||
  input.includes("it hod img")
){ output = `
  <div class="hod-card">
    <h3>👨‍🏫 IT HOD — Mr. K. Vijay Kumar</h3>
    <img src="https://anurag.ac.in/wp-content/uploads/2024/08/IT-HOD.jpg"
         alt="IT HOD Photo">
    <p>
     Head of Department, IT<br>
      Mr. K. Vijay Kumar, M.Tech (Ph.D),Contact Us ,Head of the Department 📞9553122276,📧 hod.inf@anurag.ac.in   
    </p>
  </div>
  `;
  } else if(input.includes("eee hod")||
    input.includes("eee hod photo") ||
    input.includes("Head of Department eee ") ||
    input.includes( "eee head") ||
    input.includes("eee hod img")
  ){ output = `
  <div class="hod-card">
    <h3>👨‍🔧 EEE HOD -Mr.T.Raghu,M.Tech (Ph.D)</h3>

    <img src="https://anurag.ac.in/wp-content/uploads/2024/08/EEE-HOD.jpg"
         alt="EEE HOD Photo">
    <p>
    Head of Department, EEE<br>
    Mr. T. Raghu,M.Tech (Ph.D), MISTE, Contact Us, Head of the Department,📞9553122273, 📧 hod.eee@anurag.ac.in
    </p>
  </div>
   `; 
  } else if(input.includes("ece hod")||
    input.includes("ece hod photo") ||
    input.includes("Head of Department ece ") ||
    input.includes( "ece head") ||
    input.includes("ece hod img")
){
   output = `
    <div class="hod-card">
      <h3>👨‍🏫 ECE HOD -Dr. G. Venkata Hari Prasad ,B.E.</h3>
      <img src="https://anurag.ac.in/wp-content/uploads/2024/01/ANRK-ECE-HOD-Dr.G.Venkata-Hari-Prasad.png"
           alt="ECE HOD Photo">
      <p>Dr. G. Venkata Hari Prasad<br>Head of Department ECE,B.E., M.Tech., Ph.D., MISTE., FIETE., MIAENG., MIE(I)., SOL-LM..., 📞9553122274,📧 hod.ece@anurag.ac.in"</p>
    </div>
  `;

  } else if(input.includes("civil hod")||
    input.includes("ce hod") ||
    input.includes("Head of Department civil") ||
    input.includes( "civil head") ||
    input.includes("civil hod img")){
      output = `
  <div class="hod-card">
    <h3>👨‍🔧 Civil HOD-Mr.S.NARESH.B.Tech. M.Tech.,(PhD)</h3>

    <img src="https://anurag.ac.in/wp-content/uploads/2024/08/Civil-HOD.jpg"
         alt="Civil HOD Photo">

    <p>Mr.S.NARESH.B.Tech. M.Tech., (PhD), Contact Us, Head of the Department, 📞9553122282, 📧 hod.civil@anurag.ac.in</p>
  </div>
  `;
  } else if(input.includes("mech hod")||
    input.includes("mech hod photo") ||
    input.includes("Head of Department mech") ||
    input.includes( "mech head") ||
    input.includes("mech hod img")){
      output = `
      <div class="hod-card">
    <h3>👨‍🔧 MECH HOD-Mr. K.Veeranjaneyulu. M.Tech, (Ph.D)</h3>

    <img src="https://anurag.ac.in/wp-content/uploads/2021/02/hodmech.jpg"
         alt="Mech HOD Photo">

    <p>Mr. K.Veeranjaneyulu. M.Tech, (Ph.D) Contact Us, Head of the Department, 📞9553122278, 📧 hod.mech@anurag.ac.in</p>
  </div>
  `;
  } else if(input.includes("h&s hod")||
    input.includes("h&s hod photo") ||
    input.includes("Head of Department h&s") ||
    input.includes( "h&s head") ||
    input.includes("1 year hod")||
    input.includes("h&s hod img")){
      output = `
  <div class="hod-card">
    <h3>🎓 H&S HOD-Dr. Ummar Pasha Shaik.M.Sc., Ph.D</h3>

    <img src="https://anurag.ac.in/wp-content/uploads/2024/08/H-S-HOD.jpg"
         alt="H&S HOD Photo">

    <p>Dr. Ummar Pasha Shaik.M.Sc., Ph.D. Contact Us,Head of the Department, 📞9553122281,📧 hod.hs @anurag.ac.i</p>
  </div>
    `;
  } else if(input.includes("mba hod")||
    input.includes("mba hod photo") ||
    input.includes("Head of Department mba") ||
    input.includes( "mba head") ||
    input.includes("mba hod img")){
      output = `
  <div class="hod-card">
    <h3>🎓 MBA HOD-Dr.S. NagaRaju.M.B.A, M.Com, Ph.D</h3>

    <img src="https://anurag.ac.in/wp-content/uploads/2023/11/MBA-HOD.jpg"
         alt="MBA HOD Photo">

    <p>Dr.S. NagaRaju.M.B.A, M.Com, Ph.D (Osmania University) Contact Us ,Head of the Department, 📞9553122280,📧 hod.mba@anurag.ac.in</p>
  </div>
  `;
  } else if(input.includes("cse")){
    output ="Computer Science & Engineering"
  } else if(input.includes("it")){
    output ="INFORMATION TECHNOLOGY"
  } else if(input.includes("aiml")){
    output ="Artificial Intelligence & Machine Learning"
  } else if(input.includes("ece")){
    output ="Electronics and Communication Engineering"
  }  else if(input.includes("eee")){
    output ="Electrical & Electronics Engineering"
  } else if(input.includes("ce")){
    output ="civil"
  } else if(input.includes("mba")){
    output ="Master of Business Administration"
  } else if(input.includes("mech")){
    output ="Mechanical Engineering"
  } else if(input.includes("h&s")){
    output ="Humanities & Sciences"
  }else if (
  input.includes("principal photo") ||
  input.includes("principal") ||
  input.includes("anrk principal") ||
  input.includes("principal image")
) {
  output = `
  <div class="hod-card" style="text-align:center;">
    <h3>🎓 Principal — Dr. T. Suresh Kumar</h3>
    <img src="https://anurag.ac.in/wp-content/uploads/2023/11/ANRK-Principal.jpg"
         alt="ANRK Principal"
         style="width:200px; border-radius:12px; margin-top:10px;">
    <p>Dr. T. Suresh Kumar<br>Professor & Principal,📱9553122270, 
    ✉ principal@anurag.ac.in</p>
  </div>
  `;
  }else if (
  input.includes("degree verify") ||
  input.includes("verify degree") ||
  input.includes("verify") ||input.includes("degree")||
  input.includes("iCredify")
) {
  output = `
    <div style="text-align:center;">
      <h3>🔍 Degree Verification</h3>
      <p>Click the button below to verify your Anurag degree or certificate:</p>
      <a href="http://icredify.com/degreeverify/anurag" target="_blank"
         style="display:inline-block;
                padding:10px 20px;
                background:#007bff;
                color:white;
                text-decoration:none;
                border-radius:8px;">
        🔗 Verify Degree
      </a>
    </div>
  `;
}else if (
  input.includes("examinations team") ||
  input.includes("exam") ||
  input.includes("examination") ||
  input.includes("exam team")
) {
  output = `
 <div style="
        padding:20px;
        border-radius:12px;
        background:linear-gradient(135deg,#1e3c72,#2a5298);
        box-shadow:0 6px 15px rgba(0,0,0,0.3);
        color:white;">
        
      <h3 style="
          text-align:center;
          color:#FFD700;
          font-size:22px;">
          📚 Examinations Team
      </h3>
      <hr style="border:1px solid rgba(255,255,255,0.3);"> 
     <hr>

      <p><strong>1. Dr. Y. Hari Krishna</strong> – COE</p>
      <p><strong>2. Mr. K. Naresh Kumar</strong> – ACOE 1</p>
      <p><strong>3. Mr. M. Basha</strong> – ACOE 2</p>
      <p><strong>4. Dr. S. Pulla Reddy</strong> – ACOE 3</p>
      <p><strong>5. Mr. G. L. N. V. Kartheek</strong> – MIS Coordinator</p>
      <p><strong>6. Mr. N. Siva Kumar</strong> – MIS Assistant</p>
      <p><strong>7. Mr. G. Ravi Kumar</strong> – Office Assistant</p>
      <p><strong>8. Mrs. J. Pranathi</strong> – Office Assistant</p>
      <p><strong>9. Mr. B. Srinivas</strong> – Attender</p>
      <p><strong>10. Mr. K. Nageswara Rao</strong> – Attender</p>
      <p>Helpdesk: 9553122277
09.00 AM to 05:00 PM during college working days</p>

    </div>
  `;

   } else {
    output = "Sorry, I don't understand that. Please try something else.";
  }
  return output;
}

// Display the user message on the chat
function displayUserMessage(message) {
  let chat = document.getElementById("chat");

  let userMessage = document.createElement("div");
  userMessage.classList.add("message");
  userMessage.classList.add("user");

  let userAvatar = document.createElement("div");
  userAvatar.classList.add("avatar");

  let userText = document.createElement("div");
  userText.classList.add("text");

  userText.innerHTML = message;

  userMessage.appendChild(userAvatar);
  userMessage.appendChild(userText);

  chat.appendChild(userMessage);
  chat.scrollTop = chat.scrollHeight;
}

// Display the bot message on the chat
function displayBotMessage(message) {
  let chat = document.getElementById("chat");

  let botMessage = document.createElement("div");
  botMessage.classList.add("message");
  botMessage.classList.add("bot");

  let botAvatar = document.createElement("div");
  botAvatar.classList.add("avatar");

  let botText = document.createElement("div");
  botText.classList.add("text");

  botText.innerHTML = message;

  botMessage.appendChild(botAvatar);
  botMessage.appendChild(botText);

  chat.appendChild(botMessage);
  chat.scrollTop = chat.scrollHeight;
}

// Send the user message and get the bot response
function sendMessage() {
  let input = document.getElementById("input").value;
  if (input) {
    displayUserMessage(input);
    let output = chatbot(input);
    setTimeout(function () {
      displayBotMessage(output);
    }, 1000);
  }
  document.getElementById("input").value = "";
}

// Add a click event listener to the button
document.getElementById("button").addEventListener("click", sendMessage);

// Add a keypress event listener to the input
document.getElementById("input").addEventListener("keypress", function (event) {
  console.log(event.key);
  if (event.key === "Enter") {
    sendMessage();
  }
});
