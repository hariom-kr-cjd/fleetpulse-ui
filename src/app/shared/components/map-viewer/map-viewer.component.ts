import {
  Component,
  Input,
  Output,
  EventEmitter,
  AfterViewInit,
  OnDestroy,
  OnChanges,
  ElementRef,
  ViewChild,
} from '@angular/core';
import * as L from 'leaflet';

export interface MapMarker {
  lat: number;
  lng: number;
  label: string;
  color: string;
}

@Component({
  selector: 'app-map-viewer',
  template: `<div #mapContainer class="map-container"></div>`,
  styles: [
    `
      .map-container {
        height: 400px;
        width: 100%;
        border-radius: 8px;
        overflow: hidden;
      }
    `,
  ],
})
export class MapViewerComponent implements AfterViewInit, OnDestroy, OnChanges {
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef;
  @Input() markers: MapMarker[] = [];
  @Input() center: [number, number] = [20.5937, 78.9629];
  @Input() zoom = 5;
  @Output() markerClick = new EventEmitter<MapMarker>();

  private map: L.Map | null = null;
  private markerLayer = L.layerGroup();

  ngAfterViewInit(): void {
    this.map = L.map(this.mapContainer.nativeElement).setView(
      this.center,
      this.zoom
    );
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);
    this.markerLayer.addTo(this.map);
    this.renderMarkers();
  }

  ngOnChanges(): void {
    if (this.map) {
      this.renderMarkers();
    }
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }

  private renderMarkers(): void {
    this.markerLayer.clearLayers();
    for (const m of this.markers) {
      const marker = L.circleMarker([m.lat, m.lng], {
        radius: 8,
        fillColor: m.color,
        color: '#fff',
        weight: 2,
        fillOpacity: 0.8,
      })
        .bindTooltip(m.label)
        .on('click', () => this.markerClick.emit(m));
      this.markerLayer.addLayer(marker);
    }
  }
}
