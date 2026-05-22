import { Component, input } from '@angular/core';
import { Defect } from '../../models';

// Renders defects as colored dots on a square representing the wafer surface.
// Wafer coordinate space is 0-300 in both axes (matches seed data).
@Component({
  selector: 'app-defect-map',
  imports: [],
  templateUrl: './defect-map.html',
  styleUrl: './defect-map.css'
})
export class DefectMap {
  defects = input<Defect[]>([]);

  readonly size = 300;   // SVG viewBox extent

  // Severity 1-2 green, 3 amber, 4-5 red.
  color(severity: number): string {
    if (severity >= 4) return '#c0392b';
    if (severity === 3) return '#e0a800';
    return '#27ae60';
  }
}
