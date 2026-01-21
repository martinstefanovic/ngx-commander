import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { TooltipDirective } from '../../common/ui/tooltip/tooltip.directive';
import { NgIconsModule } from '@ng-icons/core';
import { NavigationEnd, RouterModule } from '@angular/router';
import { ClickType } from '../../common/enums/click-type.enum';
import { CommonModule } from '@angular/common';
import { isRouteActivate } from '../../common/utils/activeRouteUtils';
import * as i0 from "@angular/core";
import * as i1 from "../../common/services/sidebar.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/common";
import * as i4 from "@ng-icons/core";
export class SidebarItemComponent {
    constructor(sidebarService, router) {
        this.sidebarService = sidebarService;
        this.router = router;
        this.isRouteActive = false;
        this.subscriptions = [];
        /**
         * Inputs
         */
        this.isSidebarClosed = false;
        this.showIcon = true;
        /**
         * Outputs
         */
        this.itemClick = new EventEmitter();
        innerWidth = window.innerWidth;
    }
    ngOnInit() {
        this.isRouteActive = isRouteActivate(this.router.url, this.item.path);
        this.router.events.subscribe((activatedRoute) => {
            if (activatedRoute instanceof NavigationEnd) {
                this.isRouteActive = isRouteActivate(activatedRoute.url, this.item.path);
                console.log(this.item.path, this.isRouteActive);
            }
        });
    }
    ngOnDestroy() {
        this.subscriptions.forEach((subscription) => subscription.unsubscribe());
    }
    onClick(event, data) {
        this.sidebarService.sidebarItemClick.next({ event, data, type: ClickType.ITEM, sidebarType: 'regular' });
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "17.0.4", ngImport: i0, type: SidebarItemComponent, deps: [{ token: i1.SidebarService }, { token: i2.Router }], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "17.0.4", type: SidebarItemComponent, isStandalone: true, selector: "app-sidebar-item", inputs: { isSidebarClosed: "isSidebarClosed", item: "item", showIcon: "showIcon" }, outputs: { itemClick: "itemClick" }, ngImport: i0, template: "@if (item?.path) {\r\n  <div\r\n    class=\"sidebar-single-item\"\r\n    [class.closed-sidebar]=\"isSidebarClosed\"\r\n    [routerLink]=\"item.path\"\r\n    [appTooltip]=\"item.title\"\r\n    [disableTooltip]=\"!isSidebarClosed\"\r\n    (click)=\"onClick($event, item)\"\r\n    [ngClass]=\"item.class\"\r\n    [class.active]=\"isRouteActive\"\r\n  >\r\n    @if (showIcon) {\r\n      <ng-icon size=\"15\" class=\"icon\" [name]=\"item.icon\" />\r\n    }\r\n    <span class=\"item-title\"> {{ item.title }} </span>\r\n  </div>\r\n}\r\n", styles: [""], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i3.NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "directive", type: TooltipDirective, selector: "[appTooltip]", inputs: ["appTooltip", "disableTooltip"] }, { kind: "ngmodule", type: NgIconsModule }, { kind: "component", type: i4.NgIcon, selector: "ng-icon", inputs: ["name", "size", "strokeWidth", "color"] }, { kind: "ngmodule", type: RouterModule }, { kind: "directive", type: i2.RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }], encapsulation: i0.ViewEncapsulation.None }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "17.0.4", ngImport: i0, type: SidebarItemComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-sidebar-item', encapsulation: ViewEncapsulation.None, standalone: true, imports: [CommonModule, TooltipDirective, NgIconsModule, RouterModule], template: "@if (item?.path) {\r\n  <div\r\n    class=\"sidebar-single-item\"\r\n    [class.closed-sidebar]=\"isSidebarClosed\"\r\n    [routerLink]=\"item.path\"\r\n    [appTooltip]=\"item.title\"\r\n    [disableTooltip]=\"!isSidebarClosed\"\r\n    (click)=\"onClick($event, item)\"\r\n    [ngClass]=\"item.class\"\r\n    [class.active]=\"isRouteActive\"\r\n  >\r\n    @if (showIcon) {\r\n      <ng-icon size=\"15\" class=\"icon\" [name]=\"item.icon\" />\r\n    }\r\n    <span class=\"item-title\"> {{ item.title }} </span>\r\n  </div>\r\n}\r\n" }]
        }], ctorParameters: () => [{ type: i1.SidebarService }, { type: i2.Router }], propDecorators: { isSidebarClosed: [{
                type: Input
            }], item: [{
                type: Input
            }], showIcon: [{
                type: Input
            }], itemClick: [{
                type: Output
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2lkZWJhci1pdGVtLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL3NpZGViYXIvc3JjL2xpYi9jb21wb25lbnRzL3NpZGViYXItaXRlbS9zaWRlYmFyLWl0ZW0uY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvc2lkZWJhci9zcmMvbGliL2NvbXBvbmVudHMvc2lkZWJhci1pdGVtL3NpZGViYXItaXRlbS5jb21wb25lbnQuaHRtbCJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsU0FBUyxFQUFFLFlBQVksRUFBRSxLQUFLLEVBQXFCLE1BQU0sRUFBRSxpQkFBaUIsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUM3RyxPQUFPLEVBQUUsZ0JBQWdCLEVBQUUsTUFBTSwyQ0FBMkMsQ0FBQztBQUM3RSxPQUFPLEVBQUUsYUFBYSxFQUFFLE1BQU0sZ0JBQWdCLENBQUM7QUFDL0MsT0FBTyxFQUFFLGFBQWEsRUFBVSxZQUFZLEVBQUUsTUFBTSxpQkFBaUIsQ0FBQztBQUV0RSxPQUFPLEVBQUUsU0FBUyxFQUFFLE1BQU0sb0NBQW9DLENBQUM7QUFDL0QsT0FBTyxFQUFFLFlBQVksRUFBRSxNQUFNLGlCQUFpQixDQUFDO0FBQy9DLE9BQU8sRUFBRSxlQUFlLEVBQUUsTUFBTSxxQ0FBcUMsQ0FBQzs7Ozs7O0FBV3RFLE1BQU0sT0FBTyxvQkFBb0I7SUFrQi9CLFlBQ1UsY0FBOEIsRUFDOUIsTUFBYztRQURkLG1CQUFjLEdBQWQsY0FBYyxDQUFnQjtRQUM5QixXQUFNLEdBQU4sTUFBTSxDQUFRO1FBZnhCLGtCQUFhLEdBQUcsS0FBSyxDQUFDO1FBQ3RCLGtCQUFhLEdBQW1CLEVBQUUsQ0FBQztRQUNuQzs7V0FFRztRQUNNLG9CQUFlLEdBQVksS0FBSyxDQUFDO1FBRWpDLGFBQVEsR0FBRyxJQUFJLENBQUM7UUFDekI7O1dBRUc7UUFDTyxjQUFTLEdBQUcsSUFBSSxZQUFZLEVBQU8sQ0FBQztRQU01QyxVQUFVLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQztJQUNqQyxDQUFDO0lBRUQsUUFBUTtRQUNOLElBQUksQ0FBQyxhQUFhLEdBQUcsZUFBZSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDdEUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsU0FBUyxDQUFDLENBQUMsY0FBYyxFQUFFLEVBQUU7WUFDOUMsSUFBSSxjQUFjLFlBQVksYUFBYSxFQUFFO2dCQUMzQyxJQUFJLENBQUMsYUFBYSxHQUFHLGVBQWUsQ0FBQyxjQUFjLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7Z0JBQ3pFLE9BQU8sQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDO2FBQ2pEO1FBQ0gsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDO0lBRUQsV0FBVztRQUNULElBQUksQ0FBQyxhQUFhLENBQUMsT0FBTyxDQUFDLENBQUMsWUFBWSxFQUFFLEVBQUUsQ0FBQyxZQUFZLENBQUMsV0FBVyxFQUFFLENBQUMsQ0FBQztJQUMzRSxDQUFDO0lBRUQsT0FBTyxDQUFDLEtBQVksRUFBRSxJQUFTO1FBQzdCLElBQUksQ0FBQyxjQUFjLENBQUMsZ0JBQWdCLENBQUMsSUFBSSxDQUFDLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsU0FBUyxDQUFDLElBQUksRUFBRSxXQUFXLEVBQUUsU0FBUyxFQUFFLENBQUMsQ0FBQztJQUMzRyxDQUFDOzhHQXpDVSxvQkFBb0I7a0dBQXBCLG9CQUFvQixxTUNsQmpDLHNoQkFpQkEseURERFksWUFBWSw2SEFBRSxnQkFBZ0Isa0dBQUUsYUFBYSw2SUFBRSxZQUFZOzsyRkFFMUQsb0JBQW9CO2tCQVJoQyxTQUFTOytCQUNFLGtCQUFrQixpQkFHYixpQkFBaUIsQ0FBQyxJQUFJLGNBQ3pCLElBQUksV0FDUCxDQUFDLFlBQVksRUFBRSxnQkFBZ0IsRUFBRSxhQUFhLEVBQUUsWUFBWSxDQUFDO3dHQVk3RCxlQUFlO3NCQUF2QixLQUFLO2dCQUNHLElBQUk7c0JBQVosS0FBSztnQkFDRyxRQUFRO3NCQUFoQixLQUFLO2dCQUlJLFNBQVM7c0JBQWxCLE1BQU0iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb21wb25lbnQsIEV2ZW50RW1pdHRlciwgSW5wdXQsIE9uRGVzdHJveSwgT25Jbml0LCBPdXRwdXQsIFZpZXdFbmNhcHN1bGF0aW9uIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IFRvb2x0aXBEaXJlY3RpdmUgfSBmcm9tICcuLi8uLi9jb21tb24vdWkvdG9vbHRpcC90b29sdGlwLmRpcmVjdGl2ZSc7XHJcbmltcG9ydCB7IE5nSWNvbnNNb2R1bGUgfSBmcm9tICdAbmctaWNvbnMvY29yZSc7XHJcbmltcG9ydCB7IE5hdmlnYXRpb25FbmQsIFJvdXRlciwgUm91dGVyTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcclxuaW1wb3J0IHsgU2lkZWJhclNlcnZpY2UgfSBmcm9tICcuLi8uLi9jb21tb24vc2VydmljZXMvc2lkZWJhci5zZXJ2aWNlJztcclxuaW1wb3J0IHsgQ2xpY2tUeXBlIH0gZnJvbSAnLi4vLi4vY29tbW9uL2VudW1zL2NsaWNrLXR5cGUuZW51bSc7XHJcbmltcG9ydCB7IENvbW1vbk1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbic7XHJcbmltcG9ydCB7IGlzUm91dGVBY3RpdmF0ZSB9IGZyb20gJy4uLy4uL2NvbW1vbi91dGlscy9hY3RpdmVSb3V0ZVV0aWxzJztcclxuaW1wb3J0IHsgU3Vic2NyaXB0aW9uIH0gZnJvbSAncnhqcyc7XHJcblxyXG5AQ29tcG9uZW50KHtcclxuICBzZWxlY3RvcjogJ2FwcC1zaWRlYmFyLWl0ZW0nLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9zaWRlYmFyLWl0ZW0uY29tcG9uZW50Lmh0bWwnLFxyXG4gIHN0eWxlVXJsczogWycuL3NpZGViYXItaXRlbS5jb21wb25lbnQuc2NzcyddLFxyXG4gIGVuY2Fwc3VsYXRpb246IFZpZXdFbmNhcHN1bGF0aW9uLk5vbmUsXHJcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcclxuICBpbXBvcnRzOiBbQ29tbW9uTW9kdWxlLCBUb29sdGlwRGlyZWN0aXZlLCBOZ0ljb25zTW9kdWxlLCBSb3V0ZXJNb2R1bGVdLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgU2lkZWJhckl0ZW1Db21wb25lbnQgaW1wbGVtZW50cyBPbkluaXQsIE9uRGVzdHJveSB7XHJcbiAgLyoqXHJcbiAgICogUHJpdmF0ZVxyXG4gICAqL1xyXG4gIGlubmVyV2lkdGg/OiBudW1iZXI7XHJcbiAgaXNSb3V0ZUFjdGl2ZSA9IGZhbHNlO1xyXG4gIHN1YnNjcmlwdGlvbnM6IFN1YnNjcmlwdGlvbltdID0gW107XHJcbiAgLyoqXHJcbiAgICogSW5wdXRzXHJcbiAgICovXHJcbiAgQElucHV0KCkgaXNTaWRlYmFyQ2xvc2VkOiBib29sZWFuID0gZmFsc2U7XHJcbiAgQElucHV0KCkgaXRlbT86IGFueTtcclxuICBASW5wdXQoKSBzaG93SWNvbiA9IHRydWU7XHJcbiAgLyoqXHJcbiAgICogT3V0cHV0c1xyXG4gICAqL1xyXG4gIEBPdXRwdXQoKSBpdGVtQ2xpY2sgPSBuZXcgRXZlbnRFbWl0dGVyPGFueT4oKTtcclxuXHJcbiAgY29uc3RydWN0b3IoXHJcbiAgICBwcml2YXRlIHNpZGViYXJTZXJ2aWNlOiBTaWRlYmFyU2VydmljZSxcclxuICAgIHByaXZhdGUgcm91dGVyOiBSb3V0ZXJcclxuICApIHtcclxuICAgIGlubmVyV2lkdGggPSB3aW5kb3cuaW5uZXJXaWR0aDtcclxuICB9XHJcblxyXG4gIG5nT25Jbml0KCk6IHZvaWQge1xyXG4gICAgdGhpcy5pc1JvdXRlQWN0aXZlID0gaXNSb3V0ZUFjdGl2YXRlKHRoaXMucm91dGVyLnVybCwgdGhpcy5pdGVtLnBhdGgpO1xyXG4gICAgdGhpcy5yb3V0ZXIuZXZlbnRzLnN1YnNjcmliZSgoYWN0aXZhdGVkUm91dGUpID0+IHtcclxuICAgICAgaWYgKGFjdGl2YXRlZFJvdXRlIGluc3RhbmNlb2YgTmF2aWdhdGlvbkVuZCkge1xyXG4gICAgICAgIHRoaXMuaXNSb3V0ZUFjdGl2ZSA9IGlzUm91dGVBY3RpdmF0ZShhY3RpdmF0ZWRSb3V0ZS51cmwsIHRoaXMuaXRlbS5wYXRoKTtcclxuICAgICAgICBjb25zb2xlLmxvZyh0aGlzLml0ZW0ucGF0aCwgdGhpcy5pc1JvdXRlQWN0aXZlKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBuZ09uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgIHRoaXMuc3Vic2NyaXB0aW9ucy5mb3JFYWNoKChzdWJzY3JpcHRpb24pID0+IHN1YnNjcmlwdGlvbi51bnN1YnNjcmliZSgpKTtcclxuICB9XHJcblxyXG4gIG9uQ2xpY2soZXZlbnQ6IEV2ZW50LCBkYXRhOiBhbnkpIHtcclxuICAgIHRoaXMuc2lkZWJhclNlcnZpY2Uuc2lkZWJhckl0ZW1DbGljay5uZXh0KHsgZXZlbnQsIGRhdGEsIHR5cGU6IENsaWNrVHlwZS5JVEVNLCBzaWRlYmFyVHlwZTogJ3JlZ3VsYXInIH0pO1xyXG4gIH1cclxufVxyXG4iLCJAaWYgKGl0ZW0/LnBhdGgpIHtcclxuICA8ZGl2XHJcbiAgICBjbGFzcz1cInNpZGViYXItc2luZ2xlLWl0ZW1cIlxyXG4gICAgW2NsYXNzLmNsb3NlZC1zaWRlYmFyXT1cImlzU2lkZWJhckNsb3NlZFwiXHJcbiAgICBbcm91dGVyTGlua109XCJpdGVtLnBhdGhcIlxyXG4gICAgW2FwcFRvb2x0aXBdPVwiaXRlbS50aXRsZVwiXHJcbiAgICBbZGlzYWJsZVRvb2x0aXBdPVwiIWlzU2lkZWJhckNsb3NlZFwiXHJcbiAgICAoY2xpY2spPVwib25DbGljaygkZXZlbnQsIGl0ZW0pXCJcclxuICAgIFtuZ0NsYXNzXT1cIml0ZW0uY2xhc3NcIlxyXG4gICAgW2NsYXNzLmFjdGl2ZV09XCJpc1JvdXRlQWN0aXZlXCJcclxuICA+XHJcbiAgICBAaWYgKHNob3dJY29uKSB7XHJcbiAgICAgIDxuZy1pY29uIHNpemU9XCIxNVwiIGNsYXNzPVwiaWNvblwiIFtuYW1lXT1cIml0ZW0uaWNvblwiIC8+XHJcbiAgICB9XHJcbiAgICA8c3BhbiBjbGFzcz1cIml0ZW0tdGl0bGVcIj4ge3sgaXRlbS50aXRsZSB9fSA8L3NwYW4+XHJcbiAgPC9kaXY+XHJcbn1cclxuIl19