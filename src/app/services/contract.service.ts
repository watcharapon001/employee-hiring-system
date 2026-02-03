import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';
import { Employee } from '../models/employee.model';

@Injectable({
    providedIn: 'root'
})
export class ContractService {

    generateContract(employees: Employee[], totalCost: number, startDate: string, endDate: string, signatureImage?: string) {
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();

        // Title
        doc.setFontSize(22);
        doc.setTextColor(44, 62, 80); // Dark Blue
        doc.text('Hiring Certificate & Agreement', pageWidth / 2, 20, { align: 'center' });

        // Header Line
        doc.setLineWidth(0.5);
        doc.setDrawColor(200, 200, 200);
        doc.line(20, 25, pageWidth - 20, 25);

        // Contract Details
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);

        let yPos = 40;

        doc.setFont('helvetica', 'bold');
        doc.text('Contract Details', 20, yPos);
        yPos += 10;

        doc.setFont('helvetica', 'normal');
        doc.text(`Date of Issue: ${new Date().toLocaleDateString()}`, 20, yPos);
        yPos += 10;
        doc.text(`Contract Duration: ${startDate} to ${endDate}`, 20, yPos);
        yPos += 10;
        doc.text(`Total Agreement Value: $${totalCost.toLocaleString()}`, 20, yPos);

        yPos += 20;

        // Personnel
        doc.setFont('helvetica', 'bold');
        doc.text('Hired Personnel', 20, yPos);
        yPos += 10;

        doc.setFont('helvetica', 'normal');
        employees.forEach((emp, index) => {
            doc.text(`${index + 1}. ${emp.firstName} ${emp.lastName} - ${emp.position} ($${emp.rate}/day)`, 30, yPos);
            yPos += 10;
        });

        yPos += 20;

        // Terms
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        const terms = 'This agreement confirms the hiring of the above personnel for the specified duration. Payment is due upon completion of services. This contract is binding and serves as a formal proof of engagement.';
        const splitTerms = doc.splitTextToSize(terms, pageWidth - 40);
        doc.text(splitTerms, 20, yPos);

        yPos += 30;

        // Signature
        if (signatureImage) {
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text('Signed by Client:', 20, yPos);
            yPos += 10;
            doc.addImage(signatureImage, 'PNG', 20, yPos, 60, 30);
        }

        doc.save('hiring-contract.pdf');
    }
}
